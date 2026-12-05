import { loginDto, registerDto, sendOtpDto } from '../dto/auth.dto';
import type { LoginDTO, RegisterDTO, SendOtpDTO } from '../dto/auth.dto';
import { authService } from './../services/auth.service'
import type { AuthService } from './../services/auth.service';
import type { Request, Response, NextFunction } from 'express';
import { validateData } from './../../../lib/validation/validation'
import { toMs } from '../../../pkgs/utils/time';
import { OTP_EXPIRY_TIME } from '../utils/otp.utils';

export class AuthController {
    private controllerAuthService: AuthService;
    constructor() {
        this.controllerAuthService = authService;
    }

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: RegisterDTO = validateData(registerDto, req.body)
            const createdUser = await this.controllerAuthService.register(data)
            res.json({
                message: "User Created Successfuly",
                success: true,
                data: createdUser
            })

        } catch (error) {
            next(error)
        }
    }

    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: LoginDTO = validateData(loginDto, req.body);
            const token = await this.controllerAuthService.login(data.email, data.password);
            res.cookie('access_token', token, {
                httpOnly: true,
                sameSite: "lax",
                maxAge: toMs(1,"hours")
            });
            res.status(200).json({
                message: "Login successfuly",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }

    sendOtp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: SendOtpDTO = validateData(sendOtpDto, req.body);
            await authService.sendOtp(data.email, data.type);
            res.status(200).json({
                message: "OTP Send Successfuly Check Your Email",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }
}

export const authController = new AuthController()