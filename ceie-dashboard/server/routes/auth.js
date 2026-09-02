import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../middleware/auth.js';
import { validate, loginSchema } from '../middleware/validate.js';

import { logAudit } from '../utils/audit.js';

const router = express.Router();
const prisma = new PrismaClient();

router.post('/login', validate(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      await logAudit(null, 'LOGIN_FAILED', 'Auth', null, 'FAILED_MISSING_CREDENTIALS', req.ip);
      return res.status(400).json({ success: false, error: { code: 'BAD_REQUEST', message: 'Email and password required' } });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      await logAudit(null, 'LOGIN_FAILED', 'Auth', email, 'FAILED_INVALID_CREDENTIALS', req.ip);
      return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid credentials' } });
    }

    if (user.status !== 'ACTIVE') {
      await logAudit(user.id, 'LOGIN_FAILED', 'Auth', user.id, 'FAILED_INACTIVE', req.ip);
      return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Account is suspended or inactive' } });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      await logAudit(user.id, 'LOGIN_FAILED', 'Auth', user.id, 'FAILED_INVALID_PASSWORD', req.ip);
      return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Invalid credentials' } });
    }

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() }
    });

    // Create JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, organizationId: user.organizationId },
      process.env.JWT_SECRET || 'super-secret-jwt-key-replace-in-production',
      { expiresIn: '8h' }
    );

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
      maxAge: 8 * 60 * 60 * 1000 // 8 hours
    });

    await logAudit(user.id, 'LOGIN_SUCCESS', 'Auth', user.id, 'SUCCESS', req.ip);

    res.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Login failed' } });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true, message: 'Logged out successfully' });
});

router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user || user.status !== 'ACTIVE') {
      return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'User inactive or not found' } });
    }
    res.json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch user' } });
  }
});

export default router;
