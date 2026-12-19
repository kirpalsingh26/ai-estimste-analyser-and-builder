import express from 'express';
import cors from 'cors';
import passport from 'passport';
import dotenv from 'dotenv';
import apiRouter from './routes';
import errorHandler from './middleware/error.middleware';

// Initialize configuration
dotenv.config();

// Initialize passport strategies
import './config/passport';

const app = express();

// Middleware
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// API Base Route
app.use('/api', apiRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use(errorHandler);

export default app;
