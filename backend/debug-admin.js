import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function debugAdmin() {
  try {
    console.log('🔍 Debugging Admin Routes...\n');

    // Step 1: Test basic admin login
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

    // Step 2: Test a simple admin route
    console.log('\n2️⃣ Testing Simple Admin Route...');
    const simpleResponse = await fetch(`${API_BASE}/admin/profile`, {
      method: 'GET',
      headers: {
        'x-admin-token': adminToken,
        'Content-Type': 'application/json',
      }
    });

    const simpleResult = await simpleResponse.json();
    console.log(`📊 Simple Route Status: ${simpleResponse.status}`);
    console.log('Simple Route Response:', JSON.stringify(simpleResult, null, 2));

    // Step 3: Test without token to see if middleware is working
    console.log('\n3️⃣ Testing Without Token...');
    const noTokenResponse = await fetch(`${API_BASE}/admin/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const noTokenResult = await noTokenResponse.json();
    console.log(`📊 No Token Status: ${noTokenResponse.status}`);
    console.log('No Token Response:', JSON.stringify(noTokenResult, null, 2));

  } catch (error) {
    console.error('❌ Debug failed:', error.message);
    console.error('Full error:', error);
  }
}

debugAdmin(); 