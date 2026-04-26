const express = require('express');
const { createBooking, getStudentBookings, getMentorBookings, updateBookingStatus } = require('../controllers/bookingController');
const { auth } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', auth, createBooking);
router.get('/student', auth, getStudentBookings);
router.get('/mentor', auth, getMentorBookings);
router.patch('/:id/status', auth, updateBookingStatus);

module.exports = router;
