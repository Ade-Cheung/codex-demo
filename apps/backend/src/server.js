import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import spatialRoutes from './routes/spatialRoutes.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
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

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
