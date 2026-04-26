const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkStats() {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'mentor301@gmail.com' }
    });

    if (!user) {
      console.log('User not found');
      return;
    }

    const mentor = await prisma.mentorProfile.findUnique({
      where: { userId: user.id }
    });

    const totalSessions = await prisma.booking.count({ where: { mentorId: mentor.id, status: 'COMPLETED' } });
    const pending = await prisma.booking.count({ where: { mentorId: mentor.id, status: 'PENDING' } });
    const mentees = await prisma.booking.groupBy({
      by: ['studentId'],
      where: { mentorId: mentor.id }
    });
    const messageCount = await prisma.message.count({
      where: { receiverId: user.id }
    });

    console.log({
      totalSessions,
      pending,
      totalMentees: mentees.length,
      messageCount,
      isApproved: mentor.isApproved
    });

  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkStats();
