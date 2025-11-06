import express from 'express';
import {
  createProperty,
  getProperties,
  getPropertyById,
  getPropertyByAccessUrl,
  updateProperty,
  deleteProperty,
  regenerateQRCode,
} from '../controllers/property.controller';
import { authenticate, isHost } from '../middleware/auth.middleware';

const router = express.Router();

// Routes protégées (nécessitent authentification)
router.post('/', authenticate, isHost, createProperty);
router.get('/', authenticate, isHost, getProperties);
router.get('/:id', authenticate, isHost, getPropertyById);
router.put('/:id', authenticate, isHost, updateProperty);
router.delete('/:id', authenticate, isHost, deleteProperty);
router.post('/:id/qrcode', authenticate, isHost, regenerateQRCode);

// Route publique (accès via QR code)
router.get('/public/:uniqueId', getPropertyByAccessUrl);

export default router;
