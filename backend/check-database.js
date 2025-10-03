import dotenv from 'dotenv';
import pg from 'pg';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'nutrition_phirst',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function checkDatabase() {
  try {
    console.log('🔍 Checking Nutrition pHirst Database Content...\n');
    
    // 1. Check if database exists and connection works
    console.log('1️⃣ Testing Database Connection...');
    const connectionTest = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected to database at:', connectionTest.rows[0].current_time);
    
    // 2. List all tables
    console.log('\n2️⃣ Database Tables:');
    const tablesResult = await pool.query(`
      SELECT table_name, table_type
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    if (tablesResult.rows.length === 0) {
      console.log('❌ No tables found! Database might be empty.');
      return;
    }
    
    tablesResult.rows.forEach(table => {
      console.log(`   📋 ${table.table_name} (${table.table_type})`);
    });
    
    // 3. Check Users table
    console.log('\n3️⃣ Users Table:');
    try {
      const usersResult = await pool.query('SELECT COUNT(*) as count FROM users');
      console.log(`   👥 Total users: ${usersResult.rows[0].count}`);
      
      if (usersResult.rows[0].count > 0) {
        const sampleUsers = await pool.query(`
          SELECT id, first_name, last_name, email, role, created_at 
          FROM users 
          ORDER BY created_at DESC 
          LIMIT 5
        `);
        console.log('   📝 Sample users:');
        sampleUsers.rows.forEach(user => {
          console.log(`      - ${user.first_name} ${user.last_name} (${user.email}) - ${user.role}`);
        });
      }
    } catch (error) {
      console.log('   ❌ Users table error:', error.message);
    }
    
    // 4. Check Categories table
    console.log('\n4️⃣ Categories Table:');
    try {
      const categoriesResult = await pool.query('SELECT COUNT(*) as count FROM categories');
      console.log(`   📂 Total categories: ${categoriesResult.rows[0].count}`);
      
      if (categoriesResult.rows[0].count > 0) {
        const categories = await pool.query('SELECT * FROM categories ORDER BY name');
        console.log('   📝 All categories:');
        categories.rows.forEach(cat => {
          console.log(`      - ${cat.name} (${cat.slug})`);
        });
      }
    } catch (error) {
      console.log('   ❌ Categories table error:', error.message);
    }
    
    // 5. Check Products table
    console.log('\n5️⃣ Products Table:');
    try {
      const productsResult = await pool.query('SELECT COUNT(*) as count FROM products');
      console.log(`   🛍️ Total products: ${productsResult.rows[0].count}`);
      
      if (productsResult.rows[0].count > 0) {
        const sampleProducts = await pool.query(`
          SELECT id, name, price, sale_price, category_id, is_featured, stock_quantity
          FROM products 
          ORDER BY created_at DESC 
          LIMIT 5
        `);
        console.log('   📝 Sample products:');
        sampleProducts.rows.forEach(product => {
          console.log(`      - ${product.name} - $${product.price} (Stock: ${product.stock_quantity})`);
        });
      }
    } catch (error) {
      console.log('   ❌ Products table error:', error.message);
    }
    
    // 6. Check Orders table
    console.log('\n6️⃣ Orders Table:');
    try {
      const ordersResult = await pool.query('SELECT COUNT(*) as count FROM orders');
      console.log(`   📦 Total orders: ${ordersResult.rows[0].count}`);
      
      if (ordersResult.rows[0].count > 0) {
        const sampleOrders = await pool.query(`
          SELECT id, order_number, total_amount, status, created_at
          FROM orders 
          ORDER BY created_at DESC 
          LIMIT 3
        `);
        console.log('   📝 Sample orders:');
        sampleOrders.rows.forEach(order => {
          console.log(`      - ${order.order_number} - $${order.total_amount} (${order.status})`);
        });
      }
    } catch (error) {
      console.log('   ❌ Orders table error:', error.message);
    }
    
    // 7. Check Admin Sessions
    console.log('\n7️⃣ Admin Sessions:');
    try {
      const sessionsResult = await pool.query('SELECT COUNT(*) as count FROM admin_sessions');
      console.log(`   🔐 Total admin sessions: ${sessionsResult.rows[0].count}`);
    } catch (error) {
      console.log('   ❌ Admin sessions table error:', error.message);
    }
    
    console.log('\n✅ Database check completed!');
    
  } catch (error) {
    console.error('❌ Database check failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

checkDatabase(); 