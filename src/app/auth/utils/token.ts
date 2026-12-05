
import jwt from 'jsonwebtoken';
import { env } from '../../../lib/config/env';

interface ITokenPayload {
    sub: string;
    name: string,
}

export const generateToken = (payload: ITokenPayload) => {
    return jwt.sign(
        payload,
        env.jwt.secret,
        { expiresIn: '1d', }
    );
};

export const verifyToken = (token: string) => {
    return jwt.verify(token, env.jwt.secret);
};