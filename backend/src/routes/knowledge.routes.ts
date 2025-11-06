import express from 'express';
import {
  createKnowledge,
  getKnowledgeByProperty,
  updateKnowledge,
  deleteKnowledge,
} from '../controllers/knowledge.controller';
import { authenticate, isHost } from '../middleware/auth.middleware';
import { uploadAny } from '../middleware/upload.middleware';

const router = express.Router();

router.post('/', authenticate, isHost, uploadAny.single('file'), createKnowledge);
router.get('/property/:propertyId', authenticate, isHost, getKnowledgeByProperty);
router.put('/:id', authenticate, isHost, updateKnowledge);
router.delete('/:id', authenticate, isHost, deleteKnowledge);

export default router;
