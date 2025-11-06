import express from 'express';
import {
  startConversation,
  sendMessage,
  getConversation,
  translateMessage,
} from '../controllers/chat.controller';

const router = express.Router();

router.post('/start', startConversation);
router.post('/message', sendMessage);
router.get('/:sessionId', getConversation);
router.post('/translate', translateMessage);

export default router;
