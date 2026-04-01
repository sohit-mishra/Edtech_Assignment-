import express from 'express';
import auth from '@/routes/auth.routes'; 
const router = express();

router.use('/auth', auth);


export default router;