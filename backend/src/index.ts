import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import routes from './routes/index.js';
import { errorHandler } from './middlewares/error.middleware.js';

dotenv.config();

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
const allowedOrigins = Array.from(
  new Set([
    ...CLIENT_URL.split(',').map((u) => u.trim().replace(/\/+$/, '')).filter(Boolean),
    'https://www.kshub.in',
    'https://kshub.in',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
  ])
);

// Security & utility middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root health check for Render
app.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'KS Hub API',
    health: '/api/health',
  });
});

// API routes
app.use('/api', routes);

// 404 fallback
app.use('*', (_req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found',
  });
});

// Global error handler
app.use(errorHandler);

// Start server (skip listen when running as a Vercel serverless function)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 KS Hub Backend Server running at http://localhost:${PORT}`);
    console.log(`📡 API endpoints mounted at http://localhost:${PORT}/api`);
  });
}

export default app;
// Production deployment sync

