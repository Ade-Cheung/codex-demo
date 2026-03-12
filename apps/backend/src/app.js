import express from 'express';
import cors from 'cors';
import spatialRoutes from './routes/spatialRoutes.js';

export function createApp({ corsOrigin = 'http://localhost:5173' } = {}) {
  const app = express();

  app.use(
    cors({
      origin: corsOrigin
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/spatial', spatialRoutes);

  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'Internal server error', detail: error.message });
  });

  return app;
}
