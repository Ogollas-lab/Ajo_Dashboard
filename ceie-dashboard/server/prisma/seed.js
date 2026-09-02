import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Clean up
  await prisma.cooperative.deleteMany({});
  await prisma.organization.deleteMany({});
  
  // Create an org
  const org = await prisma.organization.create({
    data: {
      name: 'Default Organization',
      type: 'Government',
      state: 'Lagos'
    }
  });

  // Create cooperatives based on mock data
  const coops = [
    { name: 'Oshodi Traders Union', state: 'Lagos', members: 12450, savings: 3.2, loans: 1.8, riskLevel: 'LOW', status: 'ACTIVE' },
    { name: 'Kano Textile Weavers', state: 'Kano', members: 8920, savings: 2.1, loans: 1.5, riskLevel: 'MEDIUM', status: 'ACTIVE' },
    { name: 'Ibadan Farmers Coop', state: 'Oyo', members: 15300, savings: 4.5, loans: 3.1, riskLevel: 'LOW', status: 'ACTIVE' },
    { name: 'Port Harcourt Fishermen', state: 'Rivers', members: 4200, savings: 0.8, loans: 0.9, riskLevel: 'HIGH', status: 'WATCHLIST' },
    { name: 'Abuja Tech Artisans', state: 'FCT', members: 2150, savings: 1.2, loans: 0.4, riskLevel: 'LOW', status: 'ACTIVE' },
    { name: 'Onitsha Market Women', state: 'Anambra', members: 18700, savings: 6.8, loans: 3.5, riskLevel: 'MEDIUM', status: 'ACTIVE' }
  ];

  for (const coop of coops) {
    await prisma.cooperative.create({
      data: {
        ...coop,
        organizationId: org.id
      }
    });
  }

  // Create some alerts
  await prisma.alert.deleteMany({});
  const alerts = [
    { type: 'Fraud - Velocity', severity: 'HIGH', description: 'Multiple large transfers across cooperative accounts', status: 'OPEN' },
    { type: 'Data Quality', severity: 'MEDIUM', description: 'Missing BVN for 42% of new members in Kano Textile', status: 'OPEN' },
    { type: 'Liquidity Risk', severity: 'HIGH', description: 'Abnormal withdrawal spike detected in Port Harcourt', status: 'OPEN' }
  ];

  for (const alert of alerts) {
    await prisma.alert.create({ data: alert });
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
