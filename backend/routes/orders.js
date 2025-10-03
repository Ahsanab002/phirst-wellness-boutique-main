import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderDetails,
  getAllOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authenticateToken, requireAdmin, verifyAdminSession } from '../middleware/auth.js';

const router = express.Router();

// Customer routes (authenticated)
router.post('/', authenticateToken, createOrder);
router.get('/my-orders', authenticateToken, getUserOrders);
router.get('/my-orders/:id', authenticateToken, getOrderDetails);

// Admin routes (protected)
router.get('/', verifyAdminSession, getAllOrders);
router.put('/:id/status', verifyAdminSession, updateOrderStatus);

export default router; 