// routes/auth.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { verifyToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'devsecret',
    { expiresIn: '7d' }
  );
}

function safeUser(user) {
  return { id: user._id, _id: user._id, email: user.email, name: user.name, role: user.role };
}

// ─── POST /api/auth/register ──────────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    let { name, email, password } = req.body;
    email = (email ?? '').toLowerCase().trim();

    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    if (password.length < 6)  return res.status(400).json({ error: 'Password must be at least 6 characters' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'User already exists' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ name: name ?? '', email, passwordHash });
    await user.save();

    const token = signToken(user);
    return res.status(201).json({ message: 'User created', token, user: safeUser(user) });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    let { email, password } = req.body;
    email = (email ?? '').toLowerCase().trim();

    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    const token = signToken(user);
    return res.json({ message: 'Logged in', token, user: safeUser(user) });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) return res.status(404).json({ error: 'User not found' });
    return res.json(safeUser(user));
  } catch (err) {
    console.error('GetMe error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// ─── POST /api/auth/promote (dev only) ───────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  router.post('/promote', async (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'email required' });
    try {
      const updated = await User.findOneAndUpdate(
        { email: (email ?? '').toLowerCase().trim() },
        { $set: { role: 'admin' } },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'user not found' });
      return res.json({ message: 'promoted', user: safeUser(updated) });
    } catch (err) {
      return res.status(500).json({ error: 'server error' });
    }
  });
}

export default router;