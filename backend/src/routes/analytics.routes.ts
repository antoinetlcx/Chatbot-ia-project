import express from 'express';
import { getPropertyAnalytics, getDashboardStats } from '../controllers/analytics.controller';
import { authenticate, isHost } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/property/:propertyId', authenticate, isHost, getPropertyAnalytics);
router.get('/dashboard', authenticate, isHost, getDashboardStats);

export default router;
