import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import taskRoutes from './routes/task.routes.js';
import logger from './helpers/logger.helper.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(morgan('dev', {
    stream: {
        write: (message) => logger.info(message.trim())
    }
    }));

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'API is running smoothly' });
    });

app.use('/api/tasks', taskRoutes);

app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    
    logger.error(err, err.message);

    res.status(statusCode).json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
    });

export default app;