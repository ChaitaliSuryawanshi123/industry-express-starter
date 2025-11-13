// routes/order.routes.js
import express from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  createProductAndOrder
} from '../controllers/order.controller.js';

const router = express.Router();

// customer
router.post('/', authenticate, createOrder);
router.get('/my', authenticate, getMyOrders);
router.post('/create-with-product', authenticate, createProductAndOrder);


// admin
router.get('/', authenticate, authorize('admin'), getAllOrders);

export default router;
