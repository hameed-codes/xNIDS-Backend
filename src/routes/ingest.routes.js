import { Router } from 'express';
import { ingestAlert } from '../controllers/ingest.controller.js';
import { requireApiKey } from '../middleware/apiKey.js';
import { validate } from '../middleware/validate.js';
import { alertSchema } from '../validators/alert.validator.js';

const router = Router();

router.post('/alerts', requireApiKey, validate(alertSchema), ingestAlert)

export default router;