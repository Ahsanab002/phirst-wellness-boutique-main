import jwt from 'jsonwebtoken';
import { query } from '../config/database.js';

// Middleware to verify JWT token
export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Access token required' 
    });
  }

  try {
    const jwtSecret = process.env.JWT_SECRET || 'nutrition_phirst_jwt_secret_2024_secure_key_for_authentication';
    const decoded = jwt.verify(token, jwtSecret);
    
    // Get user from database to ensure they still exist and are active
    const result = await query(
      'SELECT id, email, first_name, last_name, role, is_active FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    const user = result.rows[0];
    
    if (!user.is_active) {
      return res.status(401).json({ 
        success: false, 
        message: 'User account is deactivated' 
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false, 
        message: 'Token expired' 
      });
    }
    return res.status(403).json({ 
      success: false, 
      message: 'Invalid token' 
    });
  }
};

// Middleware to require admin role
export const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication required' 
    });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ 
      success: false, 
      message: 'Admin access required' 
    });
  }

  next();
};

// Middleware to require customer role
export const requireCustomer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication required' 
    });
  }

  if (req.user.role !== 'customer') {
    return res.status(403).json({ 
      success: false, 
      message: 'Customer access required' 
    });
  }

  next();
};

// Optional authentication - doesn't fail if no token
export const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return next(); // Continue without user
  }

  try {
    const jwtSecret = process.env.JWT_SECRET || 'nutrition_phirst_jwt_secret_2024_secure_key_for_authentication';
    const decoded = jwt.verify(token, jwtSecret);
    
    const result = await query(
      'SELECT id, email, first_name, last_name, role, is_active FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length > 0) {
      const user = result.rows[0];
      if (user.is_active) {
        req.user = user;
      }
    }

    next();
  } catch (error) {
    // Continue without user if token is invalid
    next();
  }
};

// Generate JWT token
export const generateToken = (userId) => {
  const jwtSecret = process.env.JWT_SECRET || 'nutrition_phirst_jwt_secret_2024_secure_key_for_authentication';
  return jwt.sign(
    { userId },
    jwtSecret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// Verify admin session for admin routes
export const verifyAdminSession = async (req, res, next) => {
  const token = req.headers['x-admin-token'] || req.headers['authorization']?.split(' ')[1];

  console.log('🔍 Admin session verification attempt');
  console.log('Headers:', { 
    'x-admin-token': req.headers['x-admin-token'] ? 'present' : 'missing',
    'authorization': req.headers['authorization'] ? 'present' : 'missing'
  });
  console.log('Token:', token ? token.substring(0, 20) + '...' : 'missing');

  if (!token) {
    console.log('❌ No admin token provided');
    return res.status(401).json({ 
      success: false, 
      message: 'Admin token required' 
    });
  }

  try {
    // Check if token exists in admin_sessions table
    const result = await query(
      `SELECT s.id, s.user_id, u.email, u.first_name, u.last_name, u.role 
       FROM admin_sessions s 
       JOIN users u ON s.user_id = u.id 
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = true`,
      [token]
    );

    console.log('🔍 Database query result:', result.rows.length, 'sessions found');

    if (result.rows.length === 0) {
      console.log('❌ No valid admin session found for token');
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid or expired admin session' 
      });
    }

    const session = result.rows[0];
    console.log('✅ Valid admin session found for user:', session.email);
    
    if (session.role !== 'admin') {
      console.log('❌ User is not an admin:', session.role);
      return res.status(403).json({ 
        success: false, 
        message: 'Admin access required' 
      });
    }

    req.adminUser = {
      id: session.user_id,
      email: session.email,
      firstName: session.first_name,
      lastName: session.last_name,
      role: session.role
    };

    console.log('✅ Admin session verification successful');
    next();
  } catch (error) {
    console.error('❌ Admin session verification error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
}; 