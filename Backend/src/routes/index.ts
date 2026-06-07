import express from 'express';
import auth from '@/routes/auth.routes'; 
import upload from '@/routes/upload.routes'; 
import chat from '@/routes/chat.routes'; 
const router = express();

router.use('/auth', auth);
router.use('/upload', upload);
router.use('/chat', chat);


export default router;