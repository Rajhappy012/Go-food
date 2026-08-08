// =========================
// FILE: routes/Auth.js
// =========================
import express from 'express';
import User from '../models/User.js';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || 'HaHa';

// Generate JWT token
function signToken(userId) {
  const data = { user: { id: userId } };
  return jwt.sign(data, jwtSecret, { expiresIn: '7d' });
}

// ====================== CREATE USER (SIGNUP) ======================
router.post('/createuser', [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 5 }).withMessage('Password must be at least 5 chars'),
  body('name').isLength({ min: 3 }).withMessage('Name must be at least 3 chars'),
  body('role').isIn(['community', 'restaurant', 'consumer']).withMessage('Invalid role')
], async (req, res) => {
  let success = false;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success, errors: errors.array() });
  }

  try {
    const email = String(req.body.email).toLowerCase().trim();
    const name = req.body.name.trim();
    const role = req.body.role; // 👈 get role from request

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success, error: 'Email already exists!' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const securePass = await bcrypt.hash(req.body.password, salt);

    // Create user
    user = await User.create({
      name,
      password: securePass,
      email,
      location: req.body.location,
      role
    });

    const authToken = signToken(user.id);
    success = true;
    return res.json({ success, authToken, role: user.role }); // 👈 return role to frontend

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Server Error' });
  }
});

// ====================== LOGIN USER ======================
router.post('/login', [
  body('email').isEmail(),
  body('password').exists()
], async (req, res) => {
  let success = false;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success, errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ success, error: 'User not found' });
    }

    const comparePass = await bcrypt.compare(password, user.password);
    if (!comparePass) {
      return res.status(400).json({ success, error: 'Invalid Password' });
    }

    const authToken = signToken(user.id);
    success = true;
    return res.json({ success, authToken, role: user.role }); // 👈 return role here too

  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Server Error' });
  }
});

export default router;
