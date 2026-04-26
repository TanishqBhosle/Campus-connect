const express = require('express');
const { register, login, forgotPassword, resetPassword, syncUser } = require('../controllers/authController');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/sync', syncUser);

module.exports = router;
