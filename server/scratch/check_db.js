const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkData() {
  try {
    const users = await prisma.user.findMany({
      include: { mentorProfile: true }
    });
    console.log('--- Users and Mentor Profiles ---');
    users.forEach(u => {
      console.log(`User: ${u.email} (ID: ${u.id}, Role: ${u.role})`);
      if (u.mentorProfile) {
        console.log(`  Mentor Profile ID: ${u.mentorProfile.id}`);
      }
    });

    const bookings = await prisma.booking.findMany({
      include: {
        student: { select: { email: true, name: true } },
        mentor: { include: { user: { select: { email: true, name: true } } } }
      }
    });
    console.log('\n--- Bookings ---');
    if (bookings.length === 0) {
      console.log('No bookings found.');
    } else {
      bookings.forEach(b => {
        console.log(`Booking ID: ${b.id}`);
        console.log(`  Student: ${b.student.name} (${b.student.email})`);
        console.log(`  Mentor: ${b.mentor.user.name} (${b.mentor.user.email}) - Profile ID: ${b.mentorId}`);
        console.log(`  Status: ${b.status}`);
        console.log(`  Date: ${b.date}, Time: ${b.time}`);
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkData();
