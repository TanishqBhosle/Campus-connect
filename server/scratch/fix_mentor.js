const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixMentor() {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'mentor301@gmail.com' }
    });

    if (!user) {
      console.log('User mentor301@gmail.com not found');
      return;
    }

    const profile = await prisma.mentorProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        collegeName: "Sample College",
        year: 3,
        skills: ["React", "Node.js"],
        bio: "Experienced mentor in web development.",
        isApproved: true
      }
    });

    console.log('Profile created/verified for mentor301@gmail.com:', profile.id);

    // Now create a booking for this mentor from student301@gmail.com
    const student = await prisma.user.findUnique({
      where: { email: 'student301@gmail.com' }
    });

    if (!student) {
      console.log('Student student301@gmail.com not found');
      return;
    }

    const booking = await prisma.booking.create({
      data: {
        studentId: student.id,
        mentorId: profile.id,
        date: new Date('2026-04-27'),
        time: '10:00',
        notes: 'Help me with my project!',
        status: 'PENDING'
      }
    });

    console.log('Booking created:', booking.id);
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

fixMentor();
