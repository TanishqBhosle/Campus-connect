const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getAllColleges = async (req, res) => {
  try {
    const colleges = await prisma.college.findMany();
    res.status(200).json(colleges);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching colleges', error: error.message });
  }
};

const getCollegeById = async (req, res) => {
  try {
    const { id } = req.params;
    const college = await prisma.college.findUnique({ where: { id } });
    if (!college) return res.status(404).json({ message: 'College not found' });
    res.status(200).json(college);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching college', error: error.message });
  }
};

const saveCollege = async (req, res) => {
  const { collegeId } = req.body;
  const userId = req.user.userId;

  // Check if already saved
  const existingSave = await prisma.savedCollege.findUnique({
    where: {
      userId_collegeId: { userId, collegeId }
    }
  });

  if (existingSave) {
    return res.status(400).json({ message: 'College already saved' });
  }

  const saved = await prisma.savedCollege.create({
    data: { userId, collegeId }
  });
  res.status(201).json(saved);
};

const getSavedColleges = async (req, res) => {
  const userId = req.user.userId;
  const saved = await prisma.savedCollege.findMany({
    where: { userId },
    include: { college: true }
  });
  res.status(200).json(saved);
};

// Admin Controllers
const createCollege = async (req, res) => {
  const college = await prisma.college.create({
    data: req.body
  });
  res.status(201).json(college);
};

const updateCollege = async (req, res) => {
  const { id } = req.params;
  const college = await prisma.college.update({
    where: { id },
    data: req.body
  });
  res.status(200).json(college);
};

const deleteCollege = async (req, res) => {
  const { id } = req.params;
  await prisma.college.delete({ where: { id } });
  res.status(200).json({ message: 'College deleted successfully' });
};

module.exports = { 
  getAllColleges, 
  getCollegeById, 
  saveCollege, 
  getSavedColleges,
  createCollege,
  updateCollege,
  deleteCollege
};
