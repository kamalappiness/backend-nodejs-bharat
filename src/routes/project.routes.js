import express from 'express';
import { createProject, deleteProject } from '../controllers/project.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { validationMiddleware } from '../middleware/validation.middleware.js';
import { createProjectSchema } from '../utils/validators.js';

const router = express.Router();

router.post('/', authMiddleware, validationMiddleware(createProjectSchema), createProject);
router.delete('/:projectId', authMiddleware, deleteProject);

export default router;
