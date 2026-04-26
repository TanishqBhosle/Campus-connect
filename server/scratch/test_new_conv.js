const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testNewConv() {
  try {
    const mentor = await prisma.user.findUnique({ where: { email: 'mentor301@gmail.com' } });
    const mentorProfile = await prisma.mentorProfile.findUnique({ where: { userId: mentor.id } });
    
    // Create another student
    const student2 = await prisma.user.create({
      data: {
        email: 'student401@gmail.com',
        password: 'password123',
        name: 'student 401',
        role: 'STUDENT'
      }
    });

    // Create a booking
    await prisma.booking.create({
      data: {
        studentId: student2.id,
        mentorId: mentorProfile.id,
        date: new Date(),
        time: '11:00 AM',
        status: 'PENDING'
      }
    });

    console.log('New booking created for student 401');

  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

testNewConv();
