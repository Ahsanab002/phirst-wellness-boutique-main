import fetch from 'node-fetch';

const BASE_URL = 'http://localhost:5000';

async function testEndpoints() {
  try {
    console.log('🧪 Testing Backend Endpoints...\n');

    // Test health endpoint
    console.log('1️⃣ Testing health endpoint...');
    try {
      const healthResponse = await fetch(`${BASE_URL}/health`);
      const healthData = await healthResponse.json();
      console.log('✅ Health endpoint:', healthData);
    } catch (error) {
      console.log('❌ Health endpoint failed:', error.message);
    }

    // Test products endpoint
    console.log('\n2️⃣ Testing products endpoint...');
    try {
      const productsResponse = await fetch(`${BASE_URL}/api/products`);
      const productsData = await productsResponse.json();
      console.log('✅ Products endpoint status:', productsResponse.status);
      console.log('📦 Products count:', productsData.data?.length || 0);
      if (productsData.data && productsData.data.length > 0) {
        console.log('   First product:', productsData.data[0].name);
      }
    } catch (error) {
      console.log('❌ Products endpoint failed:', error.message);
    }

    // Test categories endpoint
    console.log('\n3️⃣ Testing categories endpoint...');
    try {
      const categoriesResponse = await fetch(`${BASE_URL}/api/products/categories`);
      const categoriesData = await categoriesResponse.json();
      console.log('✅ Categories endpoint status:', categoriesResponse.status);
      console.log('📂 Categories count:', categoriesData.data?.length || 0);
    } catch (error) {
      console.log('❌ Categories endpoint failed:', error.message);
    }

    // Test login endpoint
    console.log('\n4️⃣ Testing login endpoint...');
    try {
      const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'john@example.com',
          password: 'password123'
        })
      });
      const loginData = await loginResponse.json();
      console.log('✅ Login endpoint status:', loginResponse.status);
      console.log('🔐 Login result:', loginData.success ? 'SUCCESS' : 'FAILED');
      if (loginData.success) {
        console.log('   User:', loginData.data.user.firstName);
        console.log('   Token:', loginData.data.token ? 'PRESENT' : 'MISSING');
      } else {
        console.log('   Error:', loginData.message);
      }
    } catch (error) {
      console.log('❌ Login endpoint failed:', error.message);
    }

    // Test register endpoint
    console.log('\n5️⃣ Testing register endpoint...');
    try {
      const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: 'Test',
          lastName: 'User',
          email: 'testuser@example.com',
          password: 'password123'
        })
      });
      const registerData = await registerResponse.json();
      console.log('✅ Register endpoint status:', registerResponse.status);
      console.log('📝 Register result:', registerData.success ? 'SUCCESS' : 'FAILED');
      if (!registerData.success) {
        console.log('   Error:', registerData.message);
      }
    } catch (error) {
      console.log('❌ Register endpoint failed:', error.message);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testEndpoints(); 