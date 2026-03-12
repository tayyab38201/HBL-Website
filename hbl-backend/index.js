import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes         from './routes/auth.js';
import jobsRoutes         from './routes/jobs.js';
import applicationsRoutes from './routes/applications.js';

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// CORS
const allowedOrigins = (process.env.VITE_ORIGIN ?? 'http://localhost:5173')
  .split(',').map(o => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true); // allow server-to-server
    if (allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error(`CORS: origin ${origin} not allowed`));
  },
  credentials: true,
}));

app.use(express.json({ limit: '2mb' }));

// MongoDB
async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.error('MONGODB_URI not set'); process.exit(1); }
  try {
    await mongoose.connect(uri);
    console.log('✓ Connected to MongoDB');
  } catch (err) {
    console.error('✗ Mongo error:', err.message);
    process.exit(1);
  }
}
await connectDB();

// Routes
app.use('/api/auth',         authRoutes);
app.use('/api/jobs',         jobsRoutes);
app.use('/api/applications', applicationsRoutes);

// 404 fallback
app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found' }));
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Unhandled:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`✓ Server running on port ${PORT}`));