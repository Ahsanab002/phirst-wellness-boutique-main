import fetch from 'node-fetch';

async function testAdminEndpoint() {
  try {
    console.log('🔍 Testing Admin Login API Endpoint...');
    
    const response = await fetch('http://localhost:5000/api/auth/admin/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@nutritionphirst.com',
        password: 'admin123'
      })
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    const data = await response.json();
    console.log('Response data:', JSON.stringify(data, null, 2));
    
    if (response.ok && data.success) {
      console.log('✅ Admin login API endpoint is working correctly');
      console.log('Session token received:', data.data.token);
    } else {
      console.log('❌ Admin login API endpoint failed');
    }
    
  } catch (error) {
    console.error('❌ Error testing admin endpoint:', error.message);
  } finally {
    process.exit(0);
  }
}

testAdminEndpoint(); 