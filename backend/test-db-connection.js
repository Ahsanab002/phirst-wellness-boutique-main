import { query } from './config/database.js';

async function testDatabaseConnection() {
  try {
    console.log('🔍 Testing Database Connection...\n');

    // Test 1: Basic connection
    console.log('1️⃣ Testing basic connection...');
    const basicResult = await query('SELECT NOW() as current_time');
    console.log('✅ Basic connection successful:', basicResult.rows[0].current_time);

    // Test 2: Check if admin user exists
    console.log('\n2️⃣ Testing admin user query...');
    const adminResult = await query(
      'SELECT id, email, role FROM users WHERE email = $1 AND role = $2',
      ['admin@nutritionphirst.com', 'admin']
    );
    console.log('✅ Admin user query successful');
    console.log('Admin user found:', adminResult.rows.length > 0);
    if (adminResult.rows.length > 0) {
      console.log('Admin details:', adminResult.rows[0]);
    }

    // Test 3: Check if admin_sessions table exists
    console.log('\n3️⃣ Testing admin_sessions table...');
    const sessionsResult = await query(
      'SELECT COUNT(*) as session_count FROM admin_sessions'
    );
    console.log('✅ Admin sessions query successful');
    console.log('Sessions count:', sessionsResult.rows[0].session_count);

    // Test 4: Check if orders table exists
    console.log('\n4️⃣ Testing orders table...');
    const ordersResult = await query(
      'SELECT COUNT(*) as order_count FROM orders'
    );
    console.log('✅ Orders query successful');
    console.log('Orders count:', ordersResult.rows[0].order_count);

    // Test 5: Check if products table exists
    console.log('\n5️⃣ Testing products table...');
    const productsResult = await query(
      'SELECT COUNT(*) as product_count FROM products'
    );
    console.log('✅ Products query successful');
    console.log('Products count:', productsResult.rows[0].product_count);

    // Test 6: Test a complex query similar to dashboard
    console.log('\n6️⃣ Testing dashboard-like query...');
    const dashboardResult = await query(`
      SELECT 
        COALESCE(SUM(total_amount), 0) as total_sales,
        COUNT(*) as total_orders
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);
    console.log('✅ Dashboard query successful');
    console.log('Dashboard data:', dashboardResult.rows[0]);

    console.log('\n🎉 All database tests passed!');

  } catch (error) {
    console.error('❌ Database test failed:', error.message);
    console.error('Full error:', error);
  }
}

testDatabaseConnection(); 