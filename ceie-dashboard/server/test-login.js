async function testLogin() {
  const res = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@ceie.gov.ng', password: 'password123' })
  });
  const data = await res.json();
  const cookie = res.headers.get('set-cookie');
  console.log('Login Response:', data);
  console.log('Cookies:', cookie);
  
  if (cookie) {
    const searchRes = await fetch('http://localhost:3000/api/search?q=lagos', {
      headers: { cookie }
    });
    const searchData = await searchRes.json();
    console.log('Search Results:', JSON.stringify(searchData, null, 2));

    if (searchData.data && searchData.data.length > 0) {
      const firstResult = searchData.data[0];
      const detailsRes = await fetch(`http://localhost:3000/api/details/${firstResult.type}/${firstResult.id}`, {
        headers: { cookie }
      });
      const detailsData = await detailsRes.json();
      console.log('Details for first result:', JSON.stringify(detailsData, null, 2));
    }
  }
}

testLogin();
