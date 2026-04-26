const express = require('express');
const { 
  getAllColleges, 
  getCollegeById, 
  saveCollege, 
  getSavedColleges,
  createCollege,
  updateCollege,
  deleteCollege
} = require('../controllers/collegeController');
const { auth, adminOnly } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getAllColleges);
router.get('/saved', auth, getSavedColleges);
router.get('/:id', getCollegeById);
router.post('/save', auth, saveCollege);

// Admin routes
router.post('/', auth, adminOnly, createCollege);
router.put('/:id', auth, adminOnly, updateCollege);
router.delete('/:id', auth, adminOnly, deleteCollege);

module.exports = router;
