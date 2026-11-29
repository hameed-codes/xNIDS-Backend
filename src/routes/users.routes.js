import { Router } from "express";
import { createUser } from "../controllers/user.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/requireRole.js";
import { validate } from "../middleware/validate.js";
import { createUserSchema } from "../validators/user.validator.js";

const router = Router();

router.post('/', requireAuth, requireRole('admin'), validate(createUserSchema), createUser);

export default router;