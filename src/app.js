import express from 'express'
import cookieParser from 'cookie-parser';
import healthRoutes from './routes/health.routes.js'
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/users.routes.js'
import ingestRoutes from './routes/ingest.routes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js';


const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/ingest', ingestRoutes);


app.use(notFound);
app.use(errorHandler);

export default app;