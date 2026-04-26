const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createBooking = async (req, res, next) => {
  try {
    const { mentorId, date, time, notes } = req.body;
    const studentId = req.user.userId;

    const booking = await prisma.booking.create({
      data: {
        studentId,
        mentorId,
        date: new Date(date),
        time,
        notes: notes || "",
        status: "PENDING"
      },
      include: {
        mentor: {
          include: { user: { select: { name: true } } }
        }
      }
    });

    res.status(201).json({
      message: 'Booking request sent successfully',
      booking
    });
  } catch (error) {
    next(error);
  }
};

const getStudentBookings = async (req, res, next) => {
  try {
    const studentId = req.user.userId;
    const bookings = await prisma.booking.findMany({
      where: { studentId },
      include: {
        mentor: {
          include: { user: { select: { name: true } } }
        }
      },
      orderBy: { date: 'desc' }
    });
    res.status(200).json(bookings);
  } catch (error) {
    next(error);
  }
};

const getMentorBookings = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    console.log('Fetching bookings for mentor user:', userId);

    const mentorProfile = await prisma.mentorProfile.findUnique({ 
      where: { userId } 
    });
    
    if (!mentorProfile) {
      console.log('No mentor profile found for user:', userId);
      return res.status(200).json([]);
    }

    const bookings = await prisma.booking.findMany({
      where: { mentorId: mentorProfile.id },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        date: 'desc'
      }
    });

    console.log(`Found ${bookings.length} bookings for mentor:`, mentorProfile.id);
    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error in getMentorBookings:', error);
    next(error);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const booking = await prisma.booking.update({
      where: { id: id },
      data: { status },
      include: { 
        student: true,
        mentor: { include: { user: { select: { name: true } } } }
      }
    });

    // Emit socket event to student for real-time sync
    if (req.io) {
      req.io.to(booking.studentId).emit('booking_updated', {
        bookingId: booking.id,
        status: booking.status,
        mentorName: booking.mentor.user.name
      });
    }

    res.status(200).json({
      message: `Booking ${status.toLowerCase()} successfully`,
      booking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createBooking, getStudentBookings, getMentorBookings, updateBookingStatus };
