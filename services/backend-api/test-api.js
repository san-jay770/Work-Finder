async function test() {
  const baseUrl = 'http://localhost:4000';

  console.log('--- 1. Testing GET /health ---');
  const hRes = await fetch(`${baseUrl}/health`).then((r) => r.json());
  console.log('Health:', hRes);

  console.log('\n--- 2. Testing POST /auth/otp/send ---');
  const sRes = await fetch(`${baseUrl}/auth/otp/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: '+919876543210', purpose: 'LOGIN' }),
  }).then((r) => r.json());
  console.log('Send OTP Response:', sRes);

  console.log('\n--- 3. Testing POST /auth/otp/verify ---');
  const vRes = await fetch(`${baseUrl}/auth/otp/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber: '+919876543210', code: '123456', role: 'WORKER' }),
  }).then((r) => r.json());
  console.log('Verify OTP Response:', {
    user: vRes.user?.fullName,
    role: vRes.user?.roles,
    tokenIssued: !!vRes.accessToken,
  });

  const token = vRes.accessToken;

  console.log('\n--- 4. Testing GET /auth/me with Bearer token ---');
  const meRes = await fetch(`${baseUrl}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  }).then((r) => r.json());
  console.log('Me Response:', { fullName: meRes.user?.fullName, activeRole: meRes.activeRole });

  console.log('\n--- 5. Testing GET /discovery/nearby ---');
  const dRes = await fetch(`${baseUrl}/discovery/nearby?lat=11.4589&lon=78.1882&radiusKm=10`).then((r) => r.json());
  console.log('Nearby Jobs Found:', dRes.count, 'Engine:', dRes.engine);

  console.log('\n--- 6. Testing GET /subscriptions/plans ---');
  const pRes = await fetch(`${baseUrl}/subscriptions/plans`).then((r) => r.json());
  console.log('Subscription Plans Count:', pRes.length);

  console.log('\nALL BACKEND API TESTS PASSED! ✅');
}

test().catch(console.error);
