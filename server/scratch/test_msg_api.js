const axios = require('axios');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testSendMessage() {
  try {
    const mentor = await prisma.user.findUnique({ where: { email: 'mentor301@gmail.com' } });
    const student = await prisma.user.findUnique({ where: { email: 'student301@gmail.com' } });

    const token = jwt.sign(
      { id: mentor.id, role: mentor.role },
      process.env.JWT_SECRET || 'secret_key'
    );

    const response = await axios.post('http://localhost:5000/api/messages', {
      receiverId: student.id,
      content: 'Hello student, here is the meet link: https://meet.google.com/abc-defg-hij'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('Message sent successfully:', response.data);

    // Now check conversations
    const convResponse = await axios.get('http://localhost:5000/api/messages/conversations', {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('Conversations:', JSON.stringify(convResponse.data, null, 2));

  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testSendMessage();
