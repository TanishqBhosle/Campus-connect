const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkMentors() {
  try {
    const mentors = await prisma.user.findMany({
      where: { role: 'MENTOR' },
      include: { mentorProfile: true }
    });
    
    console.log(`Found ${mentors.length} mentors.`);
    mentors.forEach(m => {
      console.log(`User: ${m.email}, Profile Exists: ${!!m.mentorProfile}`);
    });
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkMentors();
