import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const logAudit = async (userId, action, resource, resourceId = null, result = 'SUCCESS', ipAddress = null) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        resource,
        resourceId,
        result,
        ipAddress
      }
    });
  } catch (error) {
    console.error('Failed to write audit log:', error);
  }
};
