import express from 'express';
import {
  getDashboardStats,
  getAllUsers,
  updateUser,
  deleteUser,
  getAdminProfile,
  getAnalytics
} from '../controllers/adminController.js';
import { verifyAdminSession } from '../middleware/auth.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = express.Router();

// All admin routes require admin session verification
router.use(verifyAdminSession);

// Dashboard and analytics
router.get('/dashboard/stats', getDashboardStats);
router.get('/analytics', getAnalytics);

// User management
router.get('/users', getAllUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Admin profile
router.get('/profile', getAdminProfile);

// Health check for admin routes
router.get('/health', catchAsync(async (req, res) => {
  res.json({
    success: true,
    message: 'Admin routes are working correctly',
    timestamp: new Date().toISOString(),
    adminUser: {
      id: req.adminUser.id,
      email: req.adminUser.email,
      role: req.adminUser.role
    }
  });
}));

export default router; 