import express from 'express';
import cors from 'cors';
import healthRoutes from './routes/health.js';
import notFound from './middleware/not-found.js';
import errorHandler from './middleware/error-handler.js';

const app = express();
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: '100kb' }));
app.use('/api/health', healthRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
