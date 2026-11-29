import AppError from "../utils/AppError.js";

export const notFound = (req, res, next)=> {
    next(new AppError(`Route ${req.originalUrl} not found`, 404))
};

export const errorHandler = (err, req, res, next) => {

    if (!err.isOperational) console.error(err);

    const statusCode = err.statusCode || 500;
    const message = err.isOperational ? err.message : "Something went wrong"

    res.status(statusCode).json({
        success: false,
        error: {message}
    })
}