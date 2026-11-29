import { z } from "zod";

export const createUserSchema = z.object({
    username: z.string().trim().min(3).max(50),
    email: z.string().trim().email().max(255),
    password: z.string().min(8).max(72),
    role: z.enum(['admin', 'standard_user']).default('standard_user'),
}).strict();