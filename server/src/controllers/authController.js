const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const admin = require('../config/firebaseAdmin');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const syncUser = async (req, res) => {
  const { idToken, name, role } = req.body;

  try {
    // 1. Verify Token with Firebase
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { email, uid, name: firebaseName } = decodedToken;

    // 2. Check if user exists in our DB
    let user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { mentorProfile: true }
    });

    // 3. Create user if they don't exist (First time login/register)
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: email.toLowerCase(),
          password: "FIREBASE_AUTH", // Placeholder since Firebase handles it
          name: name || firebaseName || "New User",
          role: role || 'STUDENT',
          mentorProfile: role === 'MENTOR' ? {
            create: {
              collegeName: "Not Specified",
              year: 1,
              skills: [],
              projects: [],
              bio: "",
              isApproved: true
            }
          } : undefined
        },
        include: { mentorProfile: true }
      });
    }

    // 4. Generate our own session token (Optional, or just use Firebase token)
    const token = jwt.sign(
      { id: user.id, role: user.role, firebaseUid: uid },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token
    });
  } catch (error) {
    console.error('Firebase Sync Error:', error);
    res.status(401).json({ message: 'Invalid or expired token', error: error.message });
  }
};

const register = async (req, res) => {
  const { email, password, name, role } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const normalizedPassword = password.trim();

  const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(normalizedPassword, 12);
  
  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      password: hashedPassword,
      name,
      role: role || 'STUDENT',
      mentorProfile: role === 'MENTOR' ? {
        create: {
          collegeName: "Not Specified",
          year: 1,
          skills: [],
          projects: [],
          bio: "",
          isApproved: true // Default to true for now as per previous logic
        }
      } : undefined
    },
    include: {
      mentorProfile: true
    }
  });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'secret_key',
    { expiresIn: '7d' }
  );

  res.status(201).json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
    token,
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const normalizedPassword = password.trim();

  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const isPasswordCorrect = await bcrypt.compare(normalizedPassword, user.password);
  if (!isPasswordCorrect) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'secret_key',
    { expiresIn: '7d' }
  );

  res.status(200).json({
    success: true,
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
    token,
  });
};

const forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
  if (!user) {
    // For security, don't reveal that the user doesn't exist
    return res.status(200).json({ message: 'If that email exists, a reset link has been sent' });
  }

  // Create a token that includes the user's current password hash. 
  // If the password changes, the token becomes invalid automatically.
  const secret = (process.env.JWT_SECRET || 'secret_key') + user.password;
  const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '15m' });

  const resetLink = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
  
  console.log('--- PASSWORD RESET LINK ---');
  console.log(resetLink);
  console.log('---------------------------');

  // In a real app, send email here. For now, we return success.
  res.status(200).json({ message: 'Reset link sent successfully' });
};

const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) return res.status(400).json({ message: 'Token and new password are required' });

  // 1. Decode token to find user
  const decoded = jwt.decode(token);
  if (!decoded) return res.status(400).json({ message: 'Invalid or expired token' });

  const user = await prisma.user.findUnique({ where: { id: decoded.id } });
  if (!user) return res.status(404).json({ message: 'User not found' });

  // 2. Verify token using user's current password as secret
  try {
    const secret = (process.env.JWT_SECRET || 'secret_key') + user.password;
    jwt.verify(token, secret);
  } catch (err) {
    return res.status(400).json({ message: 'Invalid or expired reset token' });
  }

  // 3. Hash new password and save
  const hashedPassword = await bcrypt.hash(newPassword.trim(), 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword }
  });

  res.status(200).json({ message: 'Password updated successfully' });
};

module.exports = { register, login, forgotPassword, resetPassword, syncUser };
