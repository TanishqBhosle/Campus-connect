const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  // Test for mentor 'anupam' who has a booking in my previous check
  const userId = 'eff96ace-9274-45cc-90b8-7ddb7e3f16cb'; // anupam's User ID
  
  console.log('Testing getMentorBookings logic for user:', userId);
  
  const mentorProfile = await prisma.mentorProfile.findUnique({ 
    where: { userId } 
  });
  
  if (!mentorProfile) {
    console.log('No profile found');
    return;
  }
  
  console.log('Found Profile ID:', mentorProfile.id);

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

  console.log(`Found ${bookings.length} bookings:`);
  console.log(JSON.stringify(bookings, null, 2));
}

check()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
