import { query } from './config/database.js';

async function testDashboard() {
  try {
    console.log('🔍 Testing Dashboard Stats...\n');

    // Test 1: Sales query
    console.log('1️⃣ Testing sales query...');
    const salesResult = await query(`
      SELECT 
        COALESCE(SUM(total_amount), 0) as total_sales,
        COUNT(*) as total_orders,
        COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending_orders,
        COUNT(CASE WHEN status = 'confirmed' THEN 1 END) as confirmed_orders,
        COUNT(CASE WHEN status = 'processing' THEN 1 END) as processing_orders,
        COUNT(CASE WHEN status = 'shipped' THEN 1 END) as shipped_orders,
        COUNT(CASE WHEN status = 'delivered' THEN 1 END) as delivered_orders,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
        AVG(total_amount) as avg_order_value,
        COUNT(CASE WHEN payment_status = 'paid' THEN 1 END) as paid_orders,
        COUNT(CASE WHEN payment_status = 'pending' THEN 1 END) as pending_payments
      FROM orders 
      WHERE created_at >= CURRENT_DATE - INTERVAL '30 days'
    `);
    console.log('✅ Sales query successful');
    console.log('Sales data:', salesResult.rows[0]);

    // Test 2: Users query
    console.log('\n2️⃣ Testing users query...');
    const userResult = await query(`
      SELECT 
        COUNT(*) as total_users,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '30 days' THEN 1 END) as new_users,
        COUNT(CASE WHEN created_at >= CURRENT_DATE - INTERVAL '7 days' THEN 1 END) as new_users_week,
        COUNT(CASE WHEN role = 'admin' THEN 1 END) as admin_users,
        COUNT(CASE WHEN email_verified = true THEN 1 END) as verified_users,
        COUNT(CASE WHEN newsletter_subscribed = true THEN 1 END) as newsletter_subscribers
      FROM users 
      WHERE is_active = true
    `);
    console.log('✅ Users query successful');
    console.log('Users data:', userResult.rows[0]);

    // Test 3: Products query
    console.log('\n3️⃣ Testing products query...');
    const productResult = await query(`
      SELECT 
        COUNT(*) as total_products,
        COUNT(CASE WHEN is_active = true THEN 1 END) as active_products,
        COUNT(CASE WHEN is_featured = true THEN 1 END) as featured_products,
        COUNT(CASE WHEN stock_quantity <= min_stock_alert THEN 1 END) as low_stock_products,
        COUNT(CASE WHEN stock_quantity = 0 THEN 1 END) as out_of_stock_products,
        AVG(price) as avg_product_price,
        SUM(stock_quantity) as total_inventory
      FROM products
    `);
    console.log('✅ Products query successful');
    console.log('Products data:', productResult.rows[0]);

    console.log('\n🎉 Dashboard tests completed!');

  } catch (error) {
    console.error('❌ Dashboard test failed:', error.message);
    console.error('Full error:', error);
  }
}

testDashboard(); 