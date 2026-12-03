import { Router } from 'express';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  googleAuthSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updateProfileSchema,
  verifyEmailSchema,
} from '@strata/shared';
import * as authController from '../controllers/auth.controller';
import { requireAuth, requireCsrf } from '../middleware/auth';
import { authRateLimiter } from '../middleware/rateLimit';
import { imageUploadMiddleware } from '../middleware/upload';
import { validateBody } from '../middleware/validate';

const router = Router();

router.get('/csrf', authController.getCsrf);

router.post(
  '/register',
  authRateLimiter,
  validateBody(registerSchema),
  authController.register
);
router.post('/login', authRateLimiter, validateBody(loginSchema), authController.login);
router.post('/google', authRateLimiter, validateBody(googleAuthSchema), authController.googleAuth);
router.post('/refresh', authRateLimiter, requireCsrf, authController.refresh);
router.post('/logout', requireCsrf, authController.logout);
router.post('/logout-all', requireAuth, requireCsrf, authController.logoutAll);

router.post('/verify-email', validateBody(verifyEmailSchema), authController.verifyEmail);
router.post('/resend-verification', requireAuth, authController.resendVerification);
router.post(
  '/forgot-password',
  authRateLimiter,
  validateBody(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  '/reset-password',
  authRateLimiter,
  validateBody(resetPasswordSchema),
  authController.resetPassword
);

router.get('/me', requireAuth, authController.getMe);
router.patch('/me', requireAuth, validateBody(updateProfileSchema), authController.updateMe);
router.post(
  '/change-password',
  requireAuth,
  validateBody(changePasswordSchema),
  authController.changePassword
);
router.post(
  '/avatar',
  requireAuth,
  imageUploadMiddleware.single('avatar'),
  authController.uploadAvatar
);

router.get('/sessions', requireAuth, authController.getSessions);
router.delete('/sessions/:sessionId', requireAuth, authController.deleteSession);

export default router;
