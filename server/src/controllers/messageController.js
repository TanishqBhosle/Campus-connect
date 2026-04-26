const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;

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

    // 3. Find potential partners from bookings (for both students and mentors)
    const bookingsAsStudent = await prisma.booking.findMany({
      where: { studentId: userId },
      include: { mentor: { include: { user: { select: { id: true, name: true, role: true } } } } }
    });

    const bookingsAsMentor = await prisma.mentorProfile.findUnique({
      where: { userId },
      include: { bookings: { include: { student: { select: { id: true, name: true, role: true } } } } }
    });

    // Add mentors if student
    bookingsAsStudent.forEach(b => {
      const partner = b.mentor.user;
      if (!conversationMap.has(partner.id)) {
        conversationMap.set(partner.id, {
          id: partner.id,
          lastMessage: "Start a conversation...",
          timestamp: b.createdAt,
          partner: partner,
          isNew: true
        });
      }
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

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conversations', error: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { contactId } = req.params;

    // Check if there is an active booking between these two users
    const booking = await prisma.booking.findFirst({
      where: {
        OR: [
          { studentId: userId, mentor: { userId: contactId } },
          { studentId: contactId, mentor: { userId: userId } }
        ]
      }
    });

    if (!booking) {
      return res.status(403).json({ message: 'You can only message users you have a booking with.' });
    }

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: contactId },
          { senderId: contactId, receiverId: userId }
        ]
      },
      orderBy: { createdAt: 'asc' }
    });

    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching messages', error: error.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { receiverId, content } = req.body;

    // Check if there is an active booking between these two users
    const booking = await prisma.booking.findFirst({
      where: {
        OR: [
          { studentId: senderId, mentor: { userId: receiverId } },
          { studentId: receiverId, mentor: { userId: senderId } }
        ]
      }
    });

    if (!booking) {
      return res.status(403).json({ message: 'You can only message users you have a booking with.' });
    }

    const message = await prisma.message.create({
      data: {
        senderId,
        receiverId,
        content
      },
      include: {
        sender: { select: { id: true, name: true } },
        receiver: { select: { id: true, name: true } }
      }
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: 'Error sending message', error: error.message });
  }
};

module.exports = { getConversations, getMessages, sendMessage };
