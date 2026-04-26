const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllMentors = async (req, res, next) => {
  try {
    const mentors = await prisma.mentorProfile.findMany({
      where: { isApproved: true },
      include: {
        user: {
          select: { name: true, email: true }
        }
      }
    });
    res.status(200).json(mentors);
  } catch (error) {
    next(error);
  }
};

const getMentorById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const mentor = await prisma.mentorProfile.findUnique({
      where: { id },
      include: {
        user: {
          select: { name: true, email: true }
        },
        reviews: {
          include: {
            student: { select: { name: true } }
          }
        }
      }
    });
    if (!mentor) {
      const error = new Error('Mentor not found');
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json(mentor);
  } catch (error) {
    next(error);
  }
};

const updateMentorProfile = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const { skills, year, ...rest } = req.body;
    
    // Ensure numeric/array types are correct
    const mentor = await prisma.mentorProfile.upsert({
      where: { userId },
      update: {
        ...rest,
        year: parseInt(year),
        skills: Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim())
      },
      create: {
        userId,
        ...rest,
        year: parseInt(year),
        skills: Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim())
      }
    });
    
    res.status(200).json(mentor);
  } catch (error) {
    next(error);
  }
};

const getMyProfile = async (req, res, next) => {
  try {
    const mentor = await prisma.mentorProfile.findUnique({
      where: { userId: req.user.userId },
      include: {
        user: { select: { name: true, email: true } }
      }
    });
    if (!mentor) {
      return res.status(200).json(null);
    }
    res.status(200).json(mentor);
  } catch (error) {
    next(error);
  }
};

const getMentorStats = async (req, res, next) => {
  try {
    const mentor = await prisma.mentorProfile.findUnique({
      where: { userId: req.user.userId }
    });
    
    if (!mentor) {
      return res.status(200).json({
        totalSessions: 0,
        pending: 0,
        totalMentees: 0,
        message: 'Profile not initialized'
      });
    }

    const totalSessions = await prisma.booking.count({ where: { mentorId: mentor.id, status: 'COMPLETED' } });
    const pending = await prisma.booking.count({ where: { mentorId: mentor.id, status: 'PENDING' } });
    const mentees = await prisma.booking.groupBy({
      by: ['studentId'],
      where: { mentorId: mentor.id }
    });
    const messageCount = await prisma.message.count({
      where: { receiverId: req.user.userId }
    });

    res.status(200).json({
      totalSessions,
      pending,
      totalMentees: mentees.length,
      messageCount,
      isApproved: mentor.isApproved
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllMentors, getMentorById, updateMentorProfile, getMyProfile, getMentorStats };
