import express from 'express';
import { register } from '../controllers/auth.controller.js';
import { validationMiddleware } from '../middleware/validation.middleware.js';
import { registerSchema } from '../utils/validators.js';
import rateLimit from 'express-rate-limit';

const router = express.Router();

const registerLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many registration attempts, try later.' }
});

router.post('/register', registerLimiter, validationMiddleware(registerSchema), register);

export default router;
