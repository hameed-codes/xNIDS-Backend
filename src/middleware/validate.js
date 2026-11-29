import AppError from "../utils/AppError.js";

export const validate = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse(req.body)

        if (!result.success) {
            const message = result.error.issues
                .map((i) => `${i.path.join('.')}: ${i.message}`)
                .join(', ');
            throw new AppError(message, 400);
        }

        req.body = result.data;

        next();
    }
}