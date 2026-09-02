import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding user...');
  
  const org = await prisma.organization.findFirst();
  
  if (!org) {
    console.error('No organization found. Run main seed script first.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash('password123', 10);

  // Admin user
  await prisma.user.upsert({
    where: { email: 'admin@ceie.gov.ng' },
    update: { passwordHash, organizationId: org.id, role: 'ADMIN' },
    create: {
      email: 'admin@ceie.gov.ng',
      name: 'System Admin',
      passwordHash,
      role: 'ADMIN',
      organizationId: org.id
    }
  });

  // Analyst user
  await prisma.user.upsert({
    where: { email: 'analyst@ceie.gov.ng' },
    update: { passwordHash, organizationId: org.id, role: 'ANALYST' },
    create: {
      email: 'analyst@ceie.gov.ng',
      name: 'Data Analyst',
      passwordHash,
      role: 'ANALYST',
      organizationId: org.id
    }
  });

  console.log('Users seeded. Credentials: admin@ceie.gov.ng / password123');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
