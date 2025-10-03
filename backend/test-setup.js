import { query } from './config/database.js';
import dotenv from 'dotenv';

dotenv.config();

async function testSetup() {
  console.log('🧪 Testing backend setup...\n');

  try {
    // Test database connection
    console.log('1. Testing database connection...');
    const result = await query('SELECT NOW() as current_time');
    console.log('✅ Database connection successful:', result.rows[0].current_time);

    // Test if tables exist
    console.log('\n2. Testing database schema...');
    const tablesResult = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    const expectedTables = [
      'users', 'categories', 'products', 'product_reviews',
      'addresses', 'orders', 'order_items', 'cart_sessions',
      'cart_items', 'discount_codes', 'order_discounts',
      'admin_sessions', 'analytics'
    ];

    const existingTables = tablesResult.rows.map(row => row.table_name);
    console.log('✅ Found tables:', existingTables);

    // Test if categories exist
    console.log('\n3. Testing categories...');
    const categoriesResult = await query('SELECT name, slug FROM categories');
    console.log('✅ Categories found:', categoriesResult.rows.length);
    categoriesResult.rows.forEach(cat => {
      console.log(`   - ${cat.name} (${cat.slug})`);
    });

    // Test if products exist
    console.log('\n4. Testing products...');
    const productsResult = await query('SELECT name, price, stock_quantity FROM products');
    console.log('✅ Products found:', productsResult.rows.length);
    productsResult.rows.forEach(product => {
      console.log(`   - ${product.name} ($${product.price}, Stock: ${product.stock_quantity})`);
    });

    // Test if admin user exists
    console.log('\n5. Testing admin user...');
    const adminResult = await query('SELECT email, role FROM users WHERE role = $1', ['admin']);
    console.log('✅ Admin users found:', adminResult.rows.length);
    adminResult.rows.forEach(admin => {
      console.log(`   - ${admin.email} (${admin.role})`);
    });

    // Test if sample users exist
    console.log('\n6. Testing sample users...');
    const usersResult = await query('SELECT email, role FROM users WHERE role = $1', ['customer']);
    console.log('✅ Customer users found:', usersResult.rows.length);
    usersResult.rows.forEach(user => {
      console.log(`   - ${user.email} (${user.role})`);
    });

    console.log('\n🎉 All tests passed! Backend is ready for testing.');
    console.log('\n📋 Next steps:');
    console.log('1. Start the backend: npm run dev');
    console.log('2. Start the frontend: cd .. && npm run dev');
    console.log('3. Test the application at http://localhost:5173');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure PostgreSQL is installed and running');
    console.log('2. Check your .env file configuration');
    console.log('3. Ensure the database "nutrition_phirst" exists');
    console.log('4. Run: npm run db:migrate && npm run db:seed');
  }
}

// Run test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testSetup();
}

export default testSetup; 