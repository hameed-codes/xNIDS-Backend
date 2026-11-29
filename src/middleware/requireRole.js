import AppError from "../utils/AppError.js";

export const requireRole = (...roles) => {
    return (req, res, next) => {

        if(!roles.includes(req.user.role)) {
            throw new AppError('You do not have permission to do this', 403);
        }

        next()
    };
}