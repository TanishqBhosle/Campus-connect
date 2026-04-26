const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getStudentStats = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const savedCount = await prisma.savedCollege.count({
      where: { userId }
    });

    const activeBookings = await prisma.booking.count({
      where: { 
        studentId: userId,
        status: { in: ['PENDING', 'ACCEPTED'] }
      }
    });

    const totalSessions = await prisma.booking.count({
      where: { 
        studentId: userId,
        status: 'COMPLETED'
      }
    });

    // Get upcoming sessions preview
    const upcomingSessions = await prisma.booking.findMany({
      where: {
        studentId: userId,
        status: 'ACCEPTED',
        date: { gte: new Date() }
      },
      include: {
        mentor: {
          include: { user: { select: { name: true } } }
        }
      },
      take: 2,
      orderBy: { date: 'asc' }
    });

    res.status(200).json({
      savedCount,
      activeBookings,
      totalSessions,
      upcomingSessions
    });
  } catch (error) {
    next(error);
  }
};

const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalMentors = await prisma.mentorProfile.count({
      where: { isApproved: true }
    });
    const pendingApprovals = await prisma.mentorProfile.count({
      where: { isApproved: false }
    });
    const totalBookings = await prisma.booking.count();

    const pendingMentorList = await prisma.mentorProfile.findMany({
      where: { isApproved: false },
      include: {
        user: { select: { name: true, email: true } }
      },
      take: 5
    });

    res.status(200).json({
      totalUsers,
      totalMentors,
      pendingApprovals,
      totalBookings,
      pendingMentorList
    });
  } catch (error) {
    next(error);
  }
};

const approveMentor = async (req, res, next) => {
  try {
    const { mentorId } = req.params;
    const { approve } = req.body;

    const mentor = await prisma.mentorProfile.update({
      where: { id: mentorId },
      data: { isApproved: approve }
    });

    res.status(200).json({
      message: `Mentor ${approve ? 'approved' : 'rejected'} successfully`,
      mentor
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStudentStats, getAdminStats, approveMentor };
