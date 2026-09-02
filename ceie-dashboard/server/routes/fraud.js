import express from 'express';
import { PrismaClient } from '@prisma/client';
import { requireRole } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get fraud stats
router.get('/stats', async (req, res) => {
  try {
    const activeAlerts = await prisma.alert.count({ 
      where: { 
        status: 'OPEN',
        type: { contains: 'Fraud' }
      } 
    });

    let customerWhere = {
      transactions: {
        some: {
          riskScore: { gte: 80 }
        }
      }
    };

    if (req.user && req.user.role !== 'ADMIN' && req.user.organizationId) {
      customerWhere.organizationId = req.user.organizationId;
    }

    const highRiskCustomers = await prisma.customer.count({
      where: customerWhere
    });

    res.json({ 
      success: true, 
      data: {
        activeAlerts,
        highRiskCustomers,
        suspiciousTransactions: '142', // Mock logic
        kycQuality: '92%' // Mock logic
      } 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch fraud stats' } });
  }
});

// Get recent fraud alerts
router.get('/alerts/recent', async (req, res) => {
  try {
    const alerts = await prisma.alert.findMany({
      where: {
        type: { contains: 'Fraud' },
        status: 'OPEN'
      },
      orderBy: { createdAt: 'desc' },
      take: 10
    });
    
    // Map to frontend format
    const mappedAlerts = alerts.map(a => ({
      id: a.id.substring(0, 8),
      entity: a.entityId || 'Unknown',
      type: a.type,
      risk: a.severity,
      time: a.createdAt.toISOString(),
      status: a.status
    }));

    res.json({ success: true, data: mappedAlerts });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch alerts' } });
  }
});

export default router;
