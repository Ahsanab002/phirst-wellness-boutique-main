import pg from 'pg';
import bcrypt from 'bcryptjs';

const { Pool } = pg;

// Hardcode connection to bypass env issues
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'nutrition_phirst',
  user: 'postgres',
  password: 'Ebraheem03',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function testLogin() {
  try {
    console.log('🔍 Testing Login Functionality...\n');

    // Test connection
    console.log('1️⃣ Testing connection...');
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Connected at:', result.rows[0].current_time);

    // Check users in database
    console.log('\n2️⃣ Checking users in database...');
    const usersResult = await pool.query('SELECT id, first_name, last_name, email, password_hash, role FROM users ORDER BY email');
    
    console.log('👥 Users found:');
    usersResult.rows.forEach(user => {
      console.log(`   - ${user.first_name} ${user.last_name} (${user.email}) - ${user.role}`);
      console.log(`     Password hash: ${user.password_hash.substring(0, 20)}...`);
    });

    // Test password verification
    console.log('\n3️⃣ Testing password verification...');
    const testEmail = 'john@example.com';
    const testPassword = 'password123';
    
    const userResult = await pool.query(
      'SELECT id, first_name, last_name, email, password_hash, role FROM users WHERE email = $1',
      [testEmail]
    );

    if (userResult.rows.length === 0) {
      console.log('❌ User not found:', testEmail);
      return;
    }

    const user = userResult.rows[0];
    console.log(`✅ Found user: ${user.first_name} ${user.last_name}`);
    
    // Test password comparison
    const isValidPassword = await bcrypt.compare(testPassword, user.password_hash);
    console.log(`🔐 Password verification: ${isValidPassword ? '✅ SUCCESS' : '❌ FAILED'}`);
    
    if (isValidPassword) {
      console.log('✅ Login should work with john@example.com / password123');
    } else {
      console.log('❌ Login will fail - password hash mismatch');
      
      // Let's create a new user with correct password
      console.log('\n4️⃣ Creating test user with correct password...');
      const newPasswordHash = await bcrypt.hash('password123', 12);
      
      await pool.query(
        `INSERT INTO users (first_name, last_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (email) DO UPDATE SET password_hash = $4`,
        ['Test', 'User', 'test@example.com', newPasswordHash, 'customer']
      );
      
      console.log('✅ Created test user: test@example.com / password123');
    }

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

testLogin(); 