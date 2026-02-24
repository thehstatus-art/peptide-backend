const express = require('express');
const router = express.Router();

const {
  register,
  login,
  getCurrentUser,
  updateProfile,
  makeAdmin
} = require('../controllers/userController');

const { authMiddleware } = require('../middleware/auth');
// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Get current user
router.get('/me', authMiddleware, getCurrentUser);

// Update profile
router.put('/profile', authMiddleware, updateProfile);

// Make admin
router.put('/make-admin/:id', makeAdmin);

module.exports = router;