import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testAdminFrontendFlow() {
  try {
    console.log('🔍 Testing Admin Frontend Flow...\n');

    // Step 1: Test admin login
    console.log('1️⃣ Testing Admin Login...');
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
    console.log('Login Response:', JSON.stringify(loginResult, null, 2));

    if (!loginResponse.ok || !loginResult.success) {
      console.log('❌ Admin login failed');
      return;
    }

    console.log('✅ Admin login successful!');
    const adminToken = loginResult.data.token;
    console.log(`🔑 Token: ${adminToken.substring(0, 20)}...`);
    console.log(`👤 User Role: ${loginResult.data.user.role}`);

    // Step 2: Test admin dashboard with token
    console.log('\n2️⃣ Testing Admin Dashboard...');
    const dashboardResponse = await fetch(`${API_BASE}/admin/dashboard/stats`, {
      method: 'GET',
      headers: {
        'x-admin-token': adminToken,
        'Content-Type': 'application/json',
      }
    });

    const dashboardResult = await dashboardResponse.json();
    console.log(`📊 Dashboard Status: ${dashboardResponse.status}`);
    console.log('Dashboard Response:', JSON.stringify(dashboardResult, null, 2));

    // Step 3: Test admin profile
    console.log('\n3️⃣ Testing Admin Profile...');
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

    console.log('\n🎉 Admin Frontend Flow Test Completed!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('Full error:', error);
  }
}

testAdminFrontendFlow(); 