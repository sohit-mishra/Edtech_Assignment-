import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { env } from '@/config/env';
import routes from '@/routes/index';
import { errorMiddleware } from '@/middlewares/error.middleware';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(errorMiddleware);

app.use(cors({
    origin: env.CLIENT_URL || '*',
    credentials: true,
}))

app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.send('API is running...');
});

app.use('/api', routes);

app.use((req, res) => {
    res.status(404).json({
        message: " Route not found"
    });
})

export default app;