import { AppError } from '../../../pkgs/error/error';


export const userAlreadyExists = new AppError("User Already Exists!", 409)
export const invalidCredentials = new AppError("Invalid Credentials", 401)
export const userNotVerified = new AppError("User Not Verified!", 403)
export const userNotFound = new AppError("User Not Found!" , 400)