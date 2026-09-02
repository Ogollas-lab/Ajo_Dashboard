import express from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get all active alerts
router.get('/', verifyToken, async (req, res) => {
  try {
    // For now, alerts are global as they don't have organizationId
    const alerts = await prisma.alert.findMany({
      orderBy: { createdAt: 'desc' }
    });
    
    // Map to frontend format
    const formattedAlerts = alerts.map(a => ({
      id: a.id,
      level: a.severity === 'CRITICAL' || a.severity === 'HIGH' ? 'High' : a.severity === 'MEDIUM' ? 'Medium' : 'Low',
      message: a.description,
      resolved: a.status === 'RESOLVED'
    }));

    res.json({ success: true, data: formattedAlerts });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch alerts' } });
  }
});

// Resolve an alert
router.post('/:id/resolve', verifyToken, requireRole(['ADMIN', 'MANAGER']), async (req, res) => {
  try {
    const { id } = req.params;
    
    const alert = await prisma.alert.findUnique({ where: { id } });
    if (!alert) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Alert not found' } });
    }

    const updatedAlert = await prisma.alert.update({
      where: { id },
      data: { 
        status: 'RESOLVED',
        resolvedAt: new Date(),
        resolvedById: req.user.id
      }
    });

    res.json({ success: true, data: updatedAlert });
  } catch (error) {
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to resolve alert' } });
  }
});

export default router;
