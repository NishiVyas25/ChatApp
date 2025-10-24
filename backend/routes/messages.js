import express from 'express';

import {sendMessage, getMessageByConversation} from '../controllers/messageController.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/:conversationId', getMessageByConversation);

export default router;
