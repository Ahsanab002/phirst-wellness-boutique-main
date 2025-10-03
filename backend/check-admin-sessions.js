import { query } from './config/database.js';

async function checkAdminSessions() {
  try {
    console.log('🔍 Checking existing admin sessions...');
    
    // Check all admin sessions
    const sessionsResult = await query(
      `SELECT s.id, s.user_id, s.token_hash, s.expires_at, s.created_at, 
              u.email, u.first_name, u.last_name, u.role
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       ORDER BY s.created_at DESC`
    );
    
    if (sessionsResult.rows.length === 0) {
      console.log('❌ No admin sessions found in database');
    } else {
      console.log(`✅ Found ${sessionsResult.rows.length} admin session(s):`);
      sessionsResult.rows.forEach((session, index) => {
        const isExpired = new Date(session.expires_at) < new Date();
        console.log(`\n${index + 1}. Session ID: ${session.id}`);
        console.log(`   User: ${session.first_name} ${session.last_name} (${session.email})`);
        console.log(`   Token: ${session.token_hash.substring(0, 20)}...`);
        console.log(`   Created: ${session.created_at}`);
        console.log(`   Expires: ${session.expires_at} ${isExpired ? '❌ EXPIRED' : '✅ ACTIVE'}`);
        console.log(`   Role: ${session.role}`);
      });
    }
    
    // Check active sessions only
    const activeSessionsResult = await query(
      `SELECT COUNT(*) as count
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       WHERE s.expires_at > NOW() AND u.is_active = true`
    );
    
    console.log(`\n📊 Active admin sessions: ${activeSessionsResult.rows[0].count}`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    process.exit(0);
  }
}

checkAdminSessions(); 