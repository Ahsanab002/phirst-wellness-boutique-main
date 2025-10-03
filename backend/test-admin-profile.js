import { query } from './config/database.js';

async function testAdminProfile() {
  try {
    console.log('🔍 Testing Admin Profile Function...\n');

    // Get admin user ID
    console.log('1️⃣ Getting admin user ID...');
    const adminResult = await query(
      'SELECT id FROM users WHERE email = $1 AND role = $2',
      ['admin@nutritionphirst.com', 'admin']
    );

    if (adminResult.rows.length === 0) {
      console.log('❌ Admin user not found');
      return;
    }

    const adminId = adminResult.rows[0].id;
    console.log('✅ Admin user ID:', adminId);

    // Test the exact query from getAdminProfile
    console.log('\n2️⃣ Testing admin profile query...');
    const profileResult = await query(
      `SELECT id, first_name, last_name, email, role, created_at,
              COUNT(o.id) as total_orders_processed,
              COUNT(DISTINCT u.id) as total_users_managed
       FROM users 
       LEFT JOIN orders o ON users.id = o.user_id
       LEFT JOIN users u ON users.role = 'admin'
       WHERE users.id = $1
       GROUP BY users.id, users.first_name, users.last_name, users.email, 
                users.role, users.created_at`,
      [adminId]
    );

    console.log('✅ Admin profile query successful');
    console.log('Profile found:', profileResult.rows.length > 0);
    if (profileResult.rows.length > 0) {
      console.log('Profile details:', profileResult.rows[0]);
    }

    // Test a simpler version of the query
    console.log('\n3️⃣ Testing simplified profile query...');
    const simpleResult = await query(
      `SELECT id, first_name, last_name, email, role, created_at
       FROM users WHERE id = $1`,
      [adminId]
    );

    console.log('✅ Simple profile query successful');
    console.log('Simple profile found:', simpleResult.rows.length > 0);
    if (simpleResult.rows.length > 0) {
      console.log('Simple profile details:', simpleResult.rows[0]);
    }

    console.log('\n🎉 Admin profile tests completed!');

  } catch (error) {
    console.error('❌ Admin profile test failed:', error.message);
    console.error('Full error:', error);
  }
}

testAdminProfile(); 