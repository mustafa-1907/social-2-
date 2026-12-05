import { Router } from 'express';
import { authRouter } from './app/auth/auth.route';
export const appRouter = Router();
appRouter.use('/auth', authRouter)
