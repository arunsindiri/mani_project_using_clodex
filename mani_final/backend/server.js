require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const dprRoutes = require('./routes/dprRoutes');

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api/dpr', dprRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` });
});

const port = process.env.PORT || 5000;

async function start() {
  try {
    if (!process.env.MONGO_URI) throw new Error('MONGO_URI missing');
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET missing');
    await connectDB();
    app.listen(port, () => console.log(`API running on ${port}`));
  } catch (err) {
    console.error('Server start error:', err.message);
    process.exit(1);
  }
}

start();
