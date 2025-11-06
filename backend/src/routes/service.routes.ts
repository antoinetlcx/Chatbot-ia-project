import express from 'express';
import {
  createService,
  getServicesByProperty,
  updateService,
  deleteService,
  bookService,
  getBookingsByProperty,
  updateBookingStatus,
} from '../controllers/service.controller';
import { authenticate, isHost } from '../middleware/auth.middleware';

const router = express.Router();

// Services
router.post('/', authenticate, isHost, createService);
router.get('/property/:propertyId', getServicesByProperty);
router.put('/:id', authenticate, isHost, updateService);
router.delete('/:id', authenticate, isHost, deleteService);

// Bookings
router.post('/book', bookService);
router.get('/bookings/property/:propertyId', authenticate, isHost, getBookingsByProperty);
router.put('/bookings/:id/status', authenticate, isHost, updateBookingStatus);

export default router;
