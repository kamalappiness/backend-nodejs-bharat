import express from 'express';
import { listTasks, bulkStatus } from '../controllers/task.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validationMiddleware } from '../middleware/validation.middleware.js';
import { bulkUpdateTasksSchema } from '../utils/validators.js';

const router = express.Router();

router.get('/', authMiddleware, listTasks);
router.patch('/bulk-status', authMiddleware, validationMiddleware(bulkUpdateTasksSchema), bulkStatus);

export default router;
