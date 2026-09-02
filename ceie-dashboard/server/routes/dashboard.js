import express from 'express';
import { PrismaClient } from '@prisma/client';
import { requireRole } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get dashboard KPIs
router.get('/kpis', async (req, res) => {
  try {
    let coopWhere = {};
    if (req.user && req.user.role !== 'ADMIN' && req.user.organizationId) {
      coopWhere.organizationId = req.user.organizationId;
    }

    const totalCooperatives = await prisma.cooperative.count({ where: coopWhere });
    const activeAlerts = await prisma.alert.count({ where: { status: 'OPEN' } });
    const goldenRecords = await prisma.mdmEntity.count({ where: { matchStatus: 'MATCHED' } });
    
    // In a real system, these would be calculated dynamically
    res.json({
      success: true,
      data: {
        economicPressure: { value: '68.4', status: 'Elevated', trend: '+2.1% YoY' },
        cooperativeResilience: { value: 'B+', trend: 'Stable' },
        fraudRisk: { value: 'High', activeAlerts },
        goldenRecords: { value: goldenRecords.toLocaleString(), matchedEntities: 'Matched Entities' }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch KPIs' } });
  }
});

// Get economic pressure trend
router.get('/economic-trend', async (req, res) => {
  try {
    // Return mock trend data for now
    const trendData = [
      { month: 'Jan', inflation: 28.9, fxVolatility: 15.2, savingsStability: 82.5 },
      { month: 'Feb', inflation: 29.5, fxVolatility: 18.7, savingsStability: 80.1 },
      { month: 'Mar', inflation: 31.2, fxVolatility: 22.4, savingsStability: 76.8 },
      { month: 'Apr', inflation: 32.8, fxVolatility: 25.1, savingsStability: 73.4 },
      { month: 'May', inflation: 33.9, fxVolatility: 28.3, savingsStability: 69.2 },
      { month: 'Jun', inflation: 34.2, fxVolatility: 31.6, savingsStability: 65.5 }
    ];
    res.json({ success: true, data: trendData });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch economic trend' } });
  }
});

export default router;
