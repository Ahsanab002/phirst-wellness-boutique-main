import fetch from 'node-fetch';

const API_BASE_URL = 'http://localhost:5000/api';

async function testAdminLogin() {
  try {
    console.log('Testing admin login...');
    
    // Test admin login
    const loginResponse = await fetch(`${API_BASE_URL}/auth/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'admin@nutritionphirst.com',
        password: 'admin123'
      })
    });

    const loginData = await loginResponse.json();
    console.log('Login response:', loginData);

    if (loginData.success) {
      const token = loginData.data.token;
      console.log('Admin token received:', token);

      // Test admin dashboard with token
      const dashboardResponse = await fetch(`${API_BASE_URL}/admin/dashboard/stats`, {
        headers: {
          'x-admin-token': token,
        }
      });

      const dashboardData = await dashboardResponse.json();
      console.log('Dashboard response:', dashboardData);

      // Test admin users with token
      const usersResponse = await fetch(`${API_BASE_URL}/admin/users`, {
        headers: {
          'x-admin-token': token,
        }
      });

      const usersData = await usersResponse.json();
      console.log('Users response:', usersData);

      // Test orders with token
      const ordersResponse = await fetch(`${API_BASE_URL}/orders`, {
        headers: {
          'x-admin-token': token,
        }
      });

      const ordersData = await ordersResponse.json();
      console.log('Orders response:', ordersData);

    } else {
      console.log('Login failed:', loginData.message);
    }

  } catch (error) {
    console.error('Test error:', error);
  }
}

testAdminLogin(); 