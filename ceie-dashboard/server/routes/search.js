import express from 'express';
import { PrismaClient, Prisma } from '@prisma/client';
import { z } from 'zod';
import rateLimit from 'express-rate-limit';

const router = express.Router();
const prisma = new PrismaClient();

const searchLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute
  message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Too many search requests' } }
});

const searchSchema = z.object({
  q: z.string().min(2, "Search query must be at least 2 characters").max(100, "Search query too long")
});

router.get('/', searchLimiter, async (req, res) => {
  try {
    const { q } = req.query;
    
    // Validate input
    const validation = searchSchema.safeParse({ q });
    if (!validation.success) {
      return res.status(400).json({ success: false, error: { code: 'BAD_REQUEST', message: validation.error.errors[0].message } });
    }

    const query = validation.data.q;
    const organizationId = req.user.organizationId;
    const isAdmin = req.user.role === 'ADMIN';

    const queryWildcard = `%${query}%`;
    const orgIdStr = organizationId;

    const orgCondition = isAdmin 
      ? Prisma.sql`` 
      : Prisma.sql`organizationId = ${orgIdStr} AND `;

    // Parallel searches across tables using queryRaw for case-insensitive LIKE in SQLite
    const cooperativesPromise = prisma.$queryRaw`
      SELECT * FROM Cooperative 
      WHERE ${orgCondition} (name LIKE ${queryWildcard} OR state LIKE ${queryWildcard})
      LIMIT 5
    `;

    const customersPromise = prisma.$queryRaw`
      SELECT * FROM Customer 
      WHERE ${orgCondition} (firstName LIKE ${queryWildcard} OR lastName LIKE ${queryWildcard} OR email LIKE ${queryWildcard} OR customerReference LIKE ${queryWildcard})
      LIMIT 5
    `;

    const transactionsPromise = prisma.$queryRaw`
      SELECT t.*, c.firstName as customerFirstName, c.lastName as customerLastName 
      FROM "Transaction" t
      JOIN Customer c ON t.customerId = c.id
      WHERE ${isAdmin ? Prisma.sql`` : Prisma.sql`t.organizationId = ${orgIdStr} AND `}
      (t.transactionType LIKE ${queryWildcard} OR t.location LIKE ${queryWildcard} OR t.id LIKE ${queryWildcard})
      LIMIT 5
    `;

    const mdmPromise = prisma.$queryRaw`
      SELECT * FROM MdmEntity 
      WHERE masterId LIKE ${queryWildcard} OR entityType LIKE ${queryWildcard}
      LIMIT 5
    `;

    const alertsPromise = prisma.$queryRaw`
      SELECT * FROM Alert 
      WHERE description LIKE ${queryWildcard} OR type LIKE ${queryWildcard}
      LIMIT 5
    `;

    const [cooperatives, customers, transactions, mdmEntities, alerts] = await Promise.all([
      cooperativesPromise,
      customersPromise,
      transactionsPromise,
      mdmPromise,
      alertsPromise
    ]);

    // Group and format results
    const results = [];

    cooperatives.forEach(c => {
      results.push({
        type: 'cooperative',
        id: c.id,
        title: c.name,
        subtitle: `State: ${c.state} | Members: ${c.members.toLocaleString()}`,
        riskLevel: c.riskLevel
      });
    });

    customers.forEach(c => {
      results.push({
        type: 'customer',
        id: c.id,
        title: `${c.firstName} ${c.lastName}`,
        subtitle: `Ref: ${c.customerReference} | Email: ${c.email || 'N/A'}`,
        status: c.status
      });
    });

    transactions.forEach(t => {
      results.push({
        type: 'transaction',
        id: t.id,
        title: `Transaction: ${t.transactionType}`,
        subtitle: `${t.currency} ${t.amount.toFixed(2)} | Customer: ${t.customerFirstName} ${t.customerLastName}`,
        riskScore: t.riskScore
      });
    });

    alerts.forEach(a => {
      results.push({
        type: 'alert',
        id: a.id,
        title: `Alert: ${a.type}`,
        subtitle: a.description,
        status: a.status
      });
    });

    mdmEntities.forEach(m => {
      results.push({
        type: 'mdm',
        id: m.id,
        title: `Golden Record: ${m.masterId || 'Pending'}`,
        subtitle: `Entity: ${m.entityType} | Match Status: ${m.matchStatus}`,
        status: m.matchStatus
      });
    });

    res.json({ success: true, data: results });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Search failed' } });
  }
});

export default router;
