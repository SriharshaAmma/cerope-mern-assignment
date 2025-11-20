const express = require('express');
const protect = require('../middleware/authMiddleware');
const User = require('../models/User');

const router = express.Router();

// @route GET /api/user/me
router.get('/me', protect, async (req, res) => {
  res.json(req.user);
});

// @route PUT /api/user/setup
router.put('/setup', protect, async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: req.body },
      { new: true }
    ).select('-password');
    res.json(updatedUser);
  } catch {
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route PUT /api/user/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: req.body },
      { new: true }
    ).select('-password');
    res.json(updatedUser);
  } catch {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
