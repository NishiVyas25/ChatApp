import express from 'express';

import {createConversation, getConversationByUser, getMessageByConversation} from '../controllers/conversationController.js';
//only authanticates user can access
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.post('/', authMiddleware, createConversation);
router.get('/', authMiddleware, getConversationByUser);
router.get('/:conversationId/messages', getMessageByConversation);

export default router;