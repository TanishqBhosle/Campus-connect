const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkApi() {
  try {
    const user = await prisma.user.findUnique({
      where: { email: 'mentor301@gmail.com' }
    });

    if (!user) {
      console.log('User not found');
      return;
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '7d' }
    );

    console.log('Token for mentor301:', token);

    // Mocking req.user
    const req = { user: { userId: user.id, role: user.role } };
    
    // Check mentor profile
    const mentorProfile = await prisma.mentorProfile.findUnique({ 
      where: { userId: user.id } 
    });
    console.log('Mentor Profile:', mentorProfile);

    // Fetch bookings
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

    console.log('Bookings found:', bookings.length);
    bookings.forEach(b => console.log(`- Booking ID: ${b.id}, Status: ${b.status}, Student: ${b.student.name}`));

  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkApi();
