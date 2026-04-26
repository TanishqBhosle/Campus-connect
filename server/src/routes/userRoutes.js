const express = require('express');
const router = express.Router();
const { getStudentStats, getAdminStats, approveMentor } = require('../controllers/userController');
const { auth, adminOnly } = require('../middleware/authMiddleware');

router.get('/student-stats', auth, getStudentStats);
router.get('/admin-stats', auth, adminOnly, getAdminStats);
router.post('/approve-mentor/:mentorId', auth, adminOnly, approveMentor);

module.exports = router;
