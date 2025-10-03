import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

console.log('Testing JWT functionality...');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'SET' : 'NOT SET');

try {
  const token = jwt.sign(
    { userId: 'test-user-id' },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
  console.log('✅ JWT token generated successfully');
  console.log('Token:', token.substring(0, 50) + '...');
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log('✅ JWT token verified successfully');
  console.log('Decoded:', decoded);
} catch (error) {
  console.error('❌ JWT error:', error.message);
} 