import pg from 'pg';

const { Pool } = pg;

// Hardcode the connection details to bypass env issues
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'nutrition_phirst',
  user: 'postgres',
  password: 'Ebraheem03', // Your actual password
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function simpleCheck() {
  try {
    console.log('🔍 Simple Database Check...\n');
    
    // Test connection
    console.log('1️⃣ Testing connection...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected at:', result.rows[0].current_time);
    
    // List tables
    console.log('\n2️⃣ Database tables:');
    const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    
    if (tables.rows.length === 0) {
      console.log('❌ No tables found! Database is empty.');
      console.log('💡 Run: npm run db:migrate && npm run db:seed');
      return;
    }
    
    tables.rows.forEach(table => {
      console.log(`   📋 ${table.table_name}`);
    });
    
    // Check users
    console.log('\n3️⃣ Users:');
    try {
      const users = await pool.query('SELECT COUNT(*) as count FROM users');
      console.log(`   👥 Total users: ${users.rows[0].count}`);
      
      if (users.rows[0].count > 0) {
        const sampleUsers = await pool.query(`
          SELECT first_name, last_name, email, role 
          FROM users 
          LIMIT 3
        `);
        sampleUsers.rows.forEach(user => {
          console.log(`      - ${user.first_name} ${user.last_name} (${user.email}) - ${user.role}`);
        });
      }
    } catch (error) {
      console.log('   ❌ Users table error:', error.message);
    }
    
    // Check products
    console.log('\n4️⃣ Products:');
    try {
      const products = await pool.query('SELECT COUNT(*) as count FROM products');
      console.log(`   🛍️ Total products: ${products.rows[0].count}`);
      
      if (products.rows[0].count > 0) {
        const sampleProducts = await pool.query(`
          SELECT name, price, stock_quantity 
          FROM products 
          LIMIT 3
        `);
        sampleProducts.rows.forEach(product => {
          console.log(`      - ${product.name} - $${product.price} (Stock: ${product.stock_quantity})`);
        });
      }
    } catch (error) {
      console.log('   ❌ Products table error:', error.message);
    }
    
    console.log('\n✅ Database check completed!');
    
  } catch (error) {
    console.error('❌ Database check failed:', error.message);
    console.error('\n💡 Troubleshooting:');
    console.error('1. Make sure PostgreSQL is running');
    console.error('2. Check if database "nutrition_phirst" exists');
    console.error('3. Verify password is correct');
    console.error('4. Try: psql -U postgres -d nutrition_phirst -c "SELECT NOW();"');
  } finally {
    await pool.end();
  }
}

simpleCheck(); 