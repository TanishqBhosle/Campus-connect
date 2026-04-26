const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkConversations() {
  try {
    const mentor = await prisma.user.findUnique({ where: { email: 'mentor301@gmail.com' } });
    const userId = mentor.id;

    // 1. Fetch all messages involving the user
    const messages = await prisma.message.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }]
      },
      orderBy: { createdAt: 'desc' },
      include: {
        sender: { select: { id: true, name: true, role: true } },
        receiver: { select: { id: true, name: true, role: true } }
      }
    });

    const conversationMap = new Map();

    // 2. Populate with existing messages
    messages.forEach(msg => {
      const partnerId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      if (!conversationMap.has(partnerId)) {
        conversationMap.set(partnerId, {
          id: partnerId,
          lastMessage: msg.content,
          timestamp: msg.createdAt,
          partner: msg.senderId === userId ? msg.receiver : msg.sender
        });
      }
    });

    // 3. Find potential partners from bookings
    const bookingsAsMentor = await prisma.mentorProfile.findUnique({
      where: { userId },
      include: { bookings: { include: { student: { select: { id: true, name: true, role: true } } } } }
    });

    // Add students if mentor
    if (bookingsAsMentor) {
      bookingsAsMentor.bookings.forEach(b => {
        const partner = b.student;
        if (!conversationMap.has(partner.id)) {
          conversationMap.set(partner.id, {
            id: partner.id,
            lastMessage: "New mentee! Start a conversation...",
            timestamp: b.createdAt,
            partner: partner,
            isNew: true
          });
        }
      });
    }

    const result = Array.from(conversationMap.values()).sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );

    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

checkConversations();
