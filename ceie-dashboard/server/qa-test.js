import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const API_URL = 'http://localhost:3000/api';

async function runTests() {
  console.log('Starting QA IDOR test...');
  
  // 1. Setup a test organization and cooperative
  const testOrg = await prisma.organization.create({
    data: { name: 'Test Org B', type: 'Test', status: 'ACTIVE' }
  });
  
  const testCoop = await prisma.cooperative.create({
    data: {
      name: 'Test Coop B',
      state: 'FCT',
      organizationId: testOrg.id,
      riskLevel: 'LOW',
      status: 'ACTIVE'
    }
  });

  console.log(`Created Test Org B (${testOrg.id}) and Coop B (${testCoop.id})`);

  // 2. Login as Analyst (who belongs to Default Organization)
  const loginRes = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'analyst@ceie.gov.ng', password: 'password123' })
  });
  
  const setCookieHeader = loginRes.headers.get('set-cookie');
  if (!setCookieHeader) {
    console.error('Failed to get cookies on login');
    return;
  }
  
  const cookieHeader = setCookieHeader.split(';')[0];
  console.log('Logged in as analyst@ceie.gov.ng');

  // 3. Attempt to fetch Test Coop B
  const fetchRes = await fetch(`${API_URL}/details/cooperative/${testCoop.id}`, {
    headers: { 'Cookie': cookieHeader }
  });

  const body = await fetchRes.json();
  console.log('Fetch Coop B response status:', fetchRes.status);
  console.log('Fetch Coop B response body:', body);

  if (fetchRes.status === 404 || fetchRes.status === 403) {
    console.log('✅ IDOR test passed: Analyst cannot access other organization data.');
  } else {
    console.error('❌ IDOR test failed: Analyst accessed other organization data!');
  }

  // Cleanup
  await prisma.cooperative.delete({ where: { id: testCoop.id } });
  await prisma.organization.delete({ where: { id: testOrg.id } });
  console.log('Cleanup complete.');
  
  process.exit(0);
}

runTests().catch(console.error);
