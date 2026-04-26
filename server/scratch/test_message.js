const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function createMessage() {
  try {
    const mentor = await prisma.user.findUnique({ where: { email: 'mentor301@gmail.com' } });
    const student = await prisma.user.findUnique({ where: { email: 'student301@gmail.com' } });

    if (!mentor || !student) {
      console.log('Mentor or student not found');
      return;
    }

    const message = await prisma.message.create({
      data: {
        senderId: student.id,
        receiverId: mentor.id,
        content: 'Hi mentor, I have a question about the slot!'
      }
    });

    console.log('Message created:', message.id);

    // Also check conversations for the mentor
    const userId = mentor.id;
    const messages = await prisma.message.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }]
      },
      include: {
        sender: { select: { id: true, name: true, role: true } },
        receiver: { select: { id: true, name: true, role: true } }
      }
    });

    console.log('Total messages for mentor:', messages.length);

  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

createMessage();
