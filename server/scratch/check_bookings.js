const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const bookings = await prisma.booking.findMany({
    include: {
      mentor: true,
      student: true
    }
  });

  console.log('--- ALL BOOKINGS ---');
  bookings.forEach(b => {
    console.log(`Booking ID: ${b.id}`);
    console.log(`  Student: ${b.student.name} (${b.studentId})`);
    console.log(`  Mentor Profile ID in Booking: ${b.mentorId}`);
    console.log(`  Mentor User Name: ${b.mentor.collegeName}`); // Using collegeName as proxy for mentor
    console.log(`  Mentor User ID: ${b.mentor.userId}`);
    console.log('---');
  });

  const mentors = await prisma.mentorProfile.findMany({
    include: { user: true }
  });
  console.log('\n--- ALL MENTOR PROFILES ---');
  mentors.forEach(m => {
    console.log(`Mentor Profile ID: ${m.id}`);
    console.log(`  User Name: ${m.user.name}`);
    console.log(`  User ID: ${m.userId}`);
    console.log('---');
  });
}

check()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
