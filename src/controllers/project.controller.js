import { createProjectWithMembers, archiveProject } from '../services/project.service.js';
import { Project } from '../models/index.js';

export const createProject = async (req, res, next) => {
  try {
    const project = await createProjectWithMembers({ ownerId: req.user.id, payload: req.body });
    res.status(201).json({ success: true, data: { project } });
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const projectId = req.params.projectId;
    const project = await Project.findByPk(projectId);

    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    if (req.user.role !== 'admin' && req.user.id !== project.ownerId) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }

    const result = await archiveProject({ projectId });
    res.json({
      success: true,
      data: { message: 'Project archived successfully', affected: result.affected }
    });
  } catch (err) {
    next(err);
  }
};
