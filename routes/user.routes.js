// routes/user.routes.js
import express from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import { getProfile, listUsers } from '../controllers/user.controller.js';

const router = express.Router();

// profile - any logged in user
router.get('/me', authenticate, getProfile);

// admin-only list
router.get('/', authenticate, authorize('admin'), listUsers);

export default router;
