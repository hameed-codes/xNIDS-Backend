import AppError from "../utils/AppError.js";
import env from "../config/env.js";

export const requireApiKey = (req, res, next) => {
    const provided = req.headers['x-api-key']

    if(provided !== env.ingestApiKey) {
        throw new AppError('Invalid API key', 401);
    }

    next();

}