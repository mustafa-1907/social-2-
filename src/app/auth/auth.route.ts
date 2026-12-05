import { Router } from 'express';
import { authController, AuthController } from './controller/auth.controller';
import { authenticate } from '../../lib/middlewares/authenticate';

export class AuthRouter {
    private authController: AuthController;
    private router: Router;
    constructor() {
        this.router = Router();
        this.authController = authController;
        this.initializeRoutes();

    }

    private initializeRoutes(): void {
        this.router.post('/register', this.authController.register);
        this.router.post('/login', this.authController.login);
        this.router.post('/send-otp' , this.authController.sendOtp)
    }

    getRouter(): Router {
        return this.router;
    }
}

export const authRouter = new AuthRouter().getRouter();