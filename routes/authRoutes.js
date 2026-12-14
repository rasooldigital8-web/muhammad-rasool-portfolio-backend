const express = require('express');
const {
  login,
  register,
  getProfile,
  getMe,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.get('/profile', protect, getProfile);
router.get('/me', protect, getMe);

module.exports = router;