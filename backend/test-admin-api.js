import fetch from 'node-fetch';

const API_BASE = 'http://localhost:5000/api';

async function testAdminLogin() {
  try {
    console.log('🔐 Testing Admin Login API...\n');

    const loginData = {
      email: 'admin@nutritionphirst.com',
      password: 'admin123'
    };

    console.log('📧 Login attempt with:');
    console.log(`   Email: ${loginData.email}`);
    console.log(`   Password: ${loginData.password}\n`);

    const response = await fetch(`${API_BASE}/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginData)
    });

    const result = await response.json();

    console.log(`📊 Response Status: ${response.status}`);
    console.log('📄 Response Body:');
    console.log(JSON.stringify(result, null, 2));

    if (response.ok && result.success) {
      console.log('\n✅ Admin login successful!');
      console.log('🔑 Admin token received');
      
      if (result.data && result.data.token) {
        console.log(`📋 Token: ${result.data.token.substring(0, 20)}...`);
        
        // Test admin dashboard with the token
        console.log('\n🧪 Testing admin dashboard access...');
        
        const dashboardResponse = await fetch(`${API_BASE}/admin/dashboard/stats`, {
          method: 'GET',
          headers: {
            'x-admin-token': result.data.token,
            'Content-Type': 'application/json',
          }
        });

        const dashboardResult = await dashboardResponse.json();
        
        console.log(`📊 Dashboard Status: ${dashboardResponse.status}`);
        console.log('📄 Dashboard Response:');
        console.log(JSON.stringify(dashboardResult, null, 2));

        if (dashboardResponse.ok) {
          console.log('\n✅ Admin dashboard access successful!');
          console.log('🎉 Admin routes are working correctly');
        } else {
          console.log('\n❌ Admin dashboard access failed');
        }
      }
    } else {
      console.log('\n❌ Admin login failed');
      console.log('🔍 Check if the server is running and admin user exists');
    }

  } catch (error) {
    console.error('❌ Error testing admin login:', error.message);
    console.error('Full error:', error);
  }
}

testAdminLogin(); 