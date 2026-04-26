const express = require('express');
const { getAllMentors, getMentorById, updateMentorProfile, getMyProfile, getMentorStats } = require('../controllers/mentorController');
const { auth } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/stats', auth, getMentorStats);
router.get('/', getAllMentors);
router.get('/me', auth, getMyProfile);
router.get('/:id', getMentorById);
router.put('/profile', auth, updateMentorProfile);

module.exports = router;
