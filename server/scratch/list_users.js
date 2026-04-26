const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const users = await prisma.user.findMany({
    include: { mentorProfile: true }
  });
  console.log(JSON.stringify(users.map(u => ({
    id: u.id,
    name: u.name,
    role: u.role,
    hasProfile: !!u.mentorProfile,
    profileId: u.mentorProfile?.id
  })), null, 2));
}

check()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
