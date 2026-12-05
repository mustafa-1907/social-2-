import { userNotVerified, invalidCredentials, userAlreadyExists, userNotFound } from './../errors/auth.errors'
import { AuthRepository, authRepository } from '../repository/auth.repository'
import type { RegisterDTO } from '../dto/auth.dto'
import { comparePassword } from '../../../pkgs/utils/hash'
import { generateToken } from '../utils/token'
import { otpRepository } from '../repository/otp.repository'
import { generateOtp, OTP_EXPIRY_TIME } from '../utils/otp.utils'
import type { IUser } from '../../user/interface/user.interface'
import { emailProvider, getEmailProvider } from '../../../pkgs/emails'
import type { EOTPType } from '../model/otp.model'
import { toSeconds } from '../../../pkgs/utils/time'
import { otpTemplate } from '../templetes/otp.temple'
import { env } from '../../../lib/config/env'

export class AuthService {
    private serviceAuthRepository: AuthRepository;
    constructor() {
        this.serviceAuthRepository = authRepository;
    }
    // Register
    register = async (userData: RegisterDTO): Promise<IUser> => {
        const userExists = await this.serviceAuthRepository.findUserByEmail(userData.email)
        if (userExists) {
            throw userAlreadyExists
        }
        const createdUser = await this.serviceAuthRepository.createUser(userData);
        return createdUser;
    }

    // Login
    login = async (email: string, password: string): Promise<string> => {
        const userExits = await this.serviceAuthRepository.findUserByEmailWithPassword(email);
        if (!userExits) {
            throw invalidCredentials;
        }
        const passwordMatch = await comparePassword(password, userExits.password)
        if (!passwordMatch) {
            throw invalidCredentials;
        }
        if (userExits.isVerified === false) {
            throw userNotVerified
        }
        const token = generateToken({
            sub: userExits._id.toString(),
            name: userExits.fullName,
        })
        return token
    }



    sendOtp = async (
        email: string,
        type: EOTPType
    ): Promise<void> => {

        const userExists =
            await this.serviceAuthRepository.findUserByEmail(email);

        if (!userExists) {
            throw userNotFound;
        }

        const otp = generateOtp();

        await otpRepository.createOtp({
            code: otp,
            email,
            type,
            expiresAt: new Date(Date.now() + OTP_EXPIRY_TIME),
        });

        await emailProvider.sendMail(
            email,
            `Your Code For ${type}:`,
            otpTemplate(type, otp)
        );
    }
    async verifyAccount() { }
    async forgetPassword() { }
}


export const authService = new AuthService()