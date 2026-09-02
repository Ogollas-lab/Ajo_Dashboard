import express from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/:type/:id', verifyToken, async (req, res) => {
  try {
    const { type, id } = req.params;
    const organizationId = req.user.organizationId;

    let data = null;

    let whereClause = { id };
    if (req.user.role !== 'ADMIN') {
      whereClause.organizationId = organizationId;
    }

    switch (type.toLowerCase()) {
      case 'cooperative':
        data = await prisma.cooperative.findFirst({
          where: whereClause
        });
        break;
      case 'customer':
        data = await prisma.customer.findFirst({
          where: whereClause
        });
        break;
      case 'transaction':
        data = await prisma.transaction.findFirst({
          where: whereClause,
          include: { customer: true }
        });
        break;
      case 'alert':
        // Alerts are global
        data = await prisma.alert.findUnique({
          where: { id }
        });
        break;
      case 'mdm':
        // MDM entities are global
        data = await prisma.mdmEntity.findUnique({
          where: { id }
        });
        break;
      default:
        return res.status(400).json({ success: false, error: { code: 'BAD_REQUEST', message: 'Invalid entity type' } });
    }

    if (!data) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: `${type} not found` } });
    }

    res.json({ success: true, data });
  } catch (error) {
    console.error('Details fetch error:', error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch details' } });
  }
});

export default router;
