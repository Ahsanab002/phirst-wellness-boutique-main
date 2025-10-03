import { query } from './config/database.js';

async function testAdminSession() {
  try {
    console.log('🔍 Testing Admin Session Verification...\n');

    // Get a valid admin session token
    console.log('1️⃣ Getting admin session token...');
    const sessionResult = await query(
      'SELECT token_hash FROM admin_sessions WHERE expires_at > NOW() LIMIT 1'
    );

    if (sessionResult.rows.length === 0) {
      console.log('❌ No active admin sessions found');
      console.log('This might be why admin routes are failing');
      return;
    }

    const token = sessionResult.rows[0].token_hash;
    console.log('✅ Found admin session token:', token.substring(0, 20) + '...');

    // Test the exact query used in verifyAdminSession
    console.log('\n2️⃣ Testing verifyAdminSession query...');
    const verifyResult = await query(
      `SELECT s.id, s.user_id, u.email, u.first_name, u.last_name, u.role 
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = true`,
      [token]
    );

    console.log('✅ Verify query successful');
    console.log('Session found:', verifyResult.rows.length > 0);
    if (verifyResult.rows.length > 0) {
      console.log('Session details:', verifyResult.rows[0]);
    }

    // Test with invalid token
    console.log('\n3️⃣ Testing with invalid token...');
    const invalidResult = await query(
      `SELECT s.id, s.user_id, u.email, u.first_name, u.last_name, u.role 
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = true`,
      ['invalid-token']
    );

    console.log('✅ Invalid token query successful');
    console.log('Invalid token found:', invalidResult.rows.length > 0);

    // Test the admin profile query specifically
    console.log('\n4️⃣ Testing admin profile query...');
    if (verifyResult.rows.length > 0) {
      const userId = verifyResult.rows[0].user_id;
      const profileResult = await query(
        `SELECT id, first_name, last_name, email, role, created_at
         FROM users WHERE id = $1`,
        [userId]
      );

      console.log('✅ Admin profile query successful');
      console.log('Profile found:', profileResult.rows.length > 0);
      if (profileResult.rows.length > 0) {
        console.log('Profile details:', profileResult.rows[0]);
      }
    }

    console.log('\n🎉 Admin session tests completed!');

  } catch (error) {
    console.error('❌ Admin session test failed:', error.message);
    console.error('Full error:', error);
  }
}

testAdminSession(); 