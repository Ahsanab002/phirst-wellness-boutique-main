import { query } from './config/database.js';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

async function testAdminSession() {
  try {
    console.log('🔍 Testing Admin Session Creation and Verification...');
    
    // 1. Check if admin user exists
    const adminResult = await query(
      'SELECT id, email, password_hash FROM users WHERE email = $1 AND role = $2',
      ['admin@nutritionphirst.com', 'admin']
    );
    
    if (adminResult.rows.length === 0) {
      console.log('❌ Admin user not found');
      return;
    }
    
    const adminUser = adminResult.rows[0];
    console.log('✅ Admin user found:', adminUser.email);
    
    // 2. Create a test admin session
    const sessionToken = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days
    
    await query(
      `INSERT INTO admin_sessions (user_id, token_hash, expires_at, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5)`,
      [adminUser.id, sessionToken, expiresAt, '127.0.0.1', 'Test Agent']
    );
    
    console.log('✅ Admin session created with token:', sessionToken);
    
    // 3. Verify the session exists
    const sessionResult = await query(
      `SELECT s.id, s.user_id, u.email, u.first_name, u.last_name, u.role 
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = true`,
      [sessionToken]
    );
    
    if (sessionResult.rows.length > 0) {
      console.log('✅ Admin session verification successful');
      console.log('Session details:', sessionResult.rows[0]);
    } else {
      console.log('❌ Admin session verification failed');
    }
    
    // 4. Clean up test session
    await query('DELETE FROM admin_sessions WHERE token_hash = $1', [sessionToken]);
    console.log('🧹 Test session cleaned up');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    process.exit(0);
  }
}

testAdminSession(); 