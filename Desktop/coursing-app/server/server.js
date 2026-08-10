import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import http from 'http';

// ── Routes ────────────────────────────────────────────────────────────────
import authRoutes from './routes/auth.js';
import adminRoutes from './routes/admin.js';
import courseRoutes from './routes/courses.js';
import paymentRoutes from './routes/payment.js';

// ── Register all models so Mongoose knows about every collection ──────────
import './models/User.js';
import './models/Course.js';
import './models/Enrollment.js';
import './models/Payment.js';
import './models/Review.js';
import './models/Notification.js';
import './models/Category.js';
import './models/Wishlist.js';
import './models/ActivityLog.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected');
    console.log('📦 Collections: users, courses, enrollments, payments, reviews, notifications, categories, wishlists, activitylogs');
  })
  .catch(err => console.log('❌ MongoDB error:', err.message));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/payment', paymentRoutes);

app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', message: 'Server running', schemas: 9 })
);

const startServer = (port) => {
  const server = http.createServer(app);
  server.listen(port, () => console.log(`✅ Server on http://localhost:${port}`));
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`⚠️  Port ${port} busy — trying ${port + 1}`);
      setTimeout(() => startServer(port + 1), 500);
    } else {
      console.error('Server error:', err.message);
    }
  });
};

startServer(parseInt(process.env.PORT) || 5000);
