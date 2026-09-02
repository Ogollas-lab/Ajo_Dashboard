import express from 'express';
import { PrismaClient } from '@prisma/client';
import { requireRole } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all cooperatives (with tenant isolation based on user)
router.get('/', async (req, res) => {
  try {
    let whereClause = {};
    
    // If not admin, restrict to user's organization
    if (req.user && req.user.role !== 'ADMIN' && req.user.organizationId) {
      whereClause.organizationId = req.user.organizationId;
    }

    const cooperatives = await prisma.cooperative.findMany({
      where: whereClause,
      orderBy: { name: 'asc' }
    });

    res.json({ success: true, data: cooperatives });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch cooperatives' } });
  }
});

// Get cooperative by ID
router.get('/:id', async (req, res) => {
  try {
    const cooperative = await prisma.cooperative.findUnique({
      where: { id: req.params.id }
    });

    if (!cooperative) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Cooperative not found' } });
    }

    // Tenant isolation check
    if (req.user && req.user.role !== 'ADMIN' && req.user.organizationId !== cooperative.organizationId) {
      return res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'Access denied' } });
    }

    res.json({ success: true, data: cooperative });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch cooperative' } });
  }
});

// Get savings trend
router.get('/analytics/savings-trend', async (req, res) => {
  try {
    // Mock analytics logic (would aggregate from DB in production)
    const trendData = [
      { month: 'Jan', savings: 15.2 },
      { month: 'Feb', savings: 15.8 },
      { month: 'Mar', savings: 16.5 },
      { month: 'Apr', savings: 17.1 },
      { month: 'May', savings: 17.8 },
      { month: 'Jun', savings: 18.6 }
    ];
    res.json({ success: true, data: trendData });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch savings trend' } });
  }
});

export default router;
