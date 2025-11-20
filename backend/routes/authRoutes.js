const express = require('express');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const passport = require('passport'); // ⬅️ You forgot this import
const User = require('../models/User');

const router = express.Router();

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// ========== 🔹 Google OAuth Login ==========
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = generateToken(req.user._id);

    // 🔹 Redirect directly to login page with token
    res.redirect(`${process.env.CLIENT_URL}/login?token=${token}`);
  }
);

// ========== 🔹 REGISTER ==========
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;

    try {
      let user = await User.findOne({ email: email.toLowerCase().trim() });
      if (user) return res.status(400).json({ message: 'Email already exists' });

      const hashedPassword = await bcrypt.hash(password, 10);

      user = await User.create({
        name,
        email: email.toLowerCase().trim(),
        password: hashedPassword,
      });

      const token = generateToken(user._id);
      const { password: _, ...userData } = user.toObject();

      res.status(201).json({ token, user: userData });
    } catch (err) {
      console.error('Registration Error:', err);
      res.status(500).json({ message: 'Server Error' });
    }
  }
);

// ========== 🔹 LOGIN ==========
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;

    try {
      console.log("Login input:", email, password);

      const user = await User.findOne({ email: email.toLowerCase().trim() });
      if (!user) return res.status(400).json({ message: 'Invalid email or password' });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

      const token = generateToken(user._id);
      const { password: _, ...userData } = user.toObject();

      res.status(200).json({ token, user: userData });
    } catch (err) {
      console.error('Login Error:', err);
      res.status(500).json({ message: 'Server Error' });
    }
  }
);

module.exports = router;
