import pg from 'pg';
import bcrypt from 'bcryptjs';

const { Pool } = pg;

// Hardcode connection to bypass env issues
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'nutrition_phirst',
  user: 'postgres',
  password: '123',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

async function checkAndCreateAdmin() {
  try {
    console.log('🔍 Checking for admin users...\n');

    // Check if admin user exists
    const adminCheck = await pool.query(
      'SELECT id, email, role, is_active FROM users WHERE email = $1',
      ['admin@nutritionphirst.com']
    );

    if (adminCheck.rows.length === 0) {
      console.log('❌ No admin user found. Creating one...');
      
      // Create admin user
      const adminPassword = 'admin123';
      const adminPasswordHash = await bcrypt.hash(adminPassword, 12);
      
      await pool.query(
        `INSERT INTO users (first_name, last_name, email, password_hash, role, is_active)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        ['Admin', 'User', 'admin@nutritionphirst.com', adminPasswordHash, 'admin', true]
      );
      
      console.log('✅ Admin user created successfully!');
      console.log('📧 Email: admin@nutritionphirst.com');
      console.log('🔑 Password: admin123');
    } else {
      const admin = adminCheck.rows[0];
      console.log('✅ Admin user found:');
      console.log(`   Email: ${admin.email}`);
      console.log(`   Role: ${admin.role}`);
      console.log(`   Active: ${admin.is_active}`);
      
      // Update admin password to ensure it's correct
      const adminPassword = 'admin123';
      const adminPasswordHash = await bcrypt.hash(adminPassword, 12);
      
      await pool.query(
        'UPDATE users SET password_hash = $1 WHERE email = $2',
        [adminPasswordHash, 'admin@nutritionphirst.com']
      );
      
      console.log('✅ Admin password updated to: admin123');
    }

    // Test admin login
    console.log('\n🧪 Testing admin login...');
    const testResult = await pool.query(
      'SELECT id, email, password_hash, role FROM users WHERE email = $1 AND role = $2',
      ['admin@nutritionphirst.com', 'admin']
    );

    if (testResult.rows.length > 0) {
      const admin = testResult.rows[0];
      const isValidPassword = await bcrypt.compare('admin123', admin.password_hash);
      
      if (isValidPassword) {
        console.log('✅ Admin login test passed!');
        console.log('🔐 Credentials: admin@nutritionphirst.com / admin123');
      } else {
        console.log('❌ Admin login test failed - password mismatch');
      }
    } else {
      console.log('❌ Admin user not found for login test');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Full error:', error);
  } finally {
    await pool.end();
  }
}

checkAndCreateAdmin(); 