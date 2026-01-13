import { Router } from 'express';
import authController from './auth.controller.js';
import { AuthGuard } from '../../middlewares/auth.middleware.js';

const router = Router();

router.post('/signup', authController.registerHandler);
router.post('/signin', authController.loginHandler);
router.post('/logout', AuthGuard, authController.logoutHandler);

export default router;
