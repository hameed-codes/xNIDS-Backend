import jwt from 'jsonwebtoken'
import env from '../config/env.js'
import AppError from '../utils/AppError.js'

export const requireAuth = async (req, res, next) => {
    const token = req.cookies.token;

    if(!token) {
        throw new AppError('Not logged in', 401);
    }

    try {
        const decoded = jwt.verify(token, env.jwtSecret);
        req.user = decoded;
        next();
    } catch (error) {
        throw new AppError('Invalid or expired token', 401);
    }
}