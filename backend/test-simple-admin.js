import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testSimpleAdmin() {
  try {
    console.log('🔍 Testing Simple Admin Routes...\n');

    // Step 1: Login
    console.log('1️⃣ Login...');
    const loginData = {
      email: 'admin@nutritionphirst.com',
      password: 'admin123'
    };

    const loginResponse = await fetch(`${API_BASE}/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData)
    });

    const loginResult = await loginResponse.json();
    console.log(`📊 Login Status: ${loginResponse.status}`);

    if (!loginResponse.ok || !loginResult.success) {
      console.log('❌ Login failed');
      return;
    }

    const adminToken = loginResult.data.token;
    console.log('✅ Login successful');

    // Step 2: Test admin profile (simplified)
    console.log('\n2️⃣ Testing Admin Profile...');
    const profileResponse = await fetch(`${API_BASE}/admin/profile`, {
      method: 'GET',
      headers: {
        'x-admin-token': adminToken,
        'Content-Type': 'application/json',
      }
    });

    const profileResult = await profileResponse.json();
    console.log(`📊 Profile Status: ${profileResponse.status}`);
    console.log('Profile Response:', JSON.stringify(profileResult, null, 2));

    // Step 3: Test users endpoint
    console.log('\n3️⃣ Testing Users Endpoint...');
    const usersResponse = await fetch(`${API_BASE}/admin/users?limit=2`, {
      method: 'GET',
      headers: {
        'x-admin-token': adminToken,
        'Content-Type': 'application/json',
      }
    });

    const usersResult = await usersResponse.json();
    console.log(`📊 Users Status: ${usersResponse.status}`);
    console.log('Users Response:', JSON.stringify(usersResult, null, 2));

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('Full error:', error);
  }
}

testSimpleAdmin(); 