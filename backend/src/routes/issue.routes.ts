import express from 'express';
import {
  reportIssue,
  getIssuesByProperty,
  updateIssueStatus,
  deleteIssue,
} from '../controllers/issue.controller';
import { authenticate, isHost } from '../middleware/auth.middleware';
import { uploadImage } from '../middleware/upload.middleware';

const router = express.Router();

router.post('/', uploadImage.array('images', 5), reportIssue);
router.get('/property/:propertyId', authenticate, isHost, getIssuesByProperty);
router.put('/:id/status', authenticate, isHost, updateIssueStatus);
router.delete('/:id', authenticate, isHost, deleteIssue);

export default router;
