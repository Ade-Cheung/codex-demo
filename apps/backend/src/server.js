import dotenv from 'dotenv';
import { createApp } from './app.js';

dotenv.config();

const port = Number(process.env.PORT || 4000);
const app = createApp({
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173'
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
