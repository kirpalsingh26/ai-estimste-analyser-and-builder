import { Router } from 'express';
import passport from 'passport';
import { protect } from '../middleware/auth.middleware';
import {
  register,
  login,
  getMe,
  updateProfile,
  googleCallback,
  appleCallback,
} from '../controllers/auth.controller';
import {
  getEstimates,
  getEstimate,
  saveEstimate,
} from '../controllers/estimate.controller';
import {
  getDatasets,
  importDataset,
} from '../controllers/dataset.controller';
import {
  getComparisons,
  getComparison,
  createComparison,
  updateComparison,
  deleteComparison,
} from '../controllers/comparison.controller';

const router = Router();

// ==========================================
// Authentication & Profile Routes
// ==========================================

// Local Auth
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', protect, getMe);
router.put('/auth/profile', protect, updateProfile);

// Google OAuth
router.get(
  '/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);
router.get(
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login?error=Google auth failed', session: false }),
  googleCallback
);

// Apple OAuth
router.get(
  '/auth/apple',
  passport.authenticate('apple', { session: false })
);
router.post(
  '/auth/apple/callback',
  passport.authenticate('apple', { failureRedirect: '/login?error=Apple auth failed', session: false }),
  appleCallback
);

// ==========================================
// Estimate Routes
// ==========================================
router.get('/estimates', protect, getEstimates);
router.get('/estimates/:id', protect, getEstimate);
router.post('/estimates', protect, saveEstimate);

// ==========================================
// Dataset Routes
// ==========================================
router.get('/datasets', protect, getDatasets);
router.post('/datasets', protect, importDataset);

// ==========================================
// Comparison Routes
// ==========================================
router.get('/comparisons', protect, getComparisons);
router.get('/comparisons/:id', protect, getComparison);
router.post('/comparisons', protect, createComparison);
router.put('/comparisons/:id', protect, updateComparison);
router.delete('/comparisons/:id', protect, deleteComparison);

// ==========================================
// AI Intelligence Engine Routes
// ==========================================
import {
  getAIHealth,
  parseEstimateAI,
  predictPriceAI,
  compareEstimatesAI,
  submitFeedbackAI,
  getAIMetrics
} from '../controllers/ai.controller';

router.get('/ai/health', getAIHealth);
router.post('/ai/parse', protect, parseEstimateAI);
router.post('/ai/predict-price', protect, predictPriceAI);
router.post('/ai/compare', protect, compareEstimatesAI);
router.post('/ai/feedback', protect, submitFeedbackAI);
router.get('/ai/metrics', protect, getAIMetrics);

export default router;
