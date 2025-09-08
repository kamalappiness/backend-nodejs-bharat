import { Project, User, Task, sequelize } from '../models/index.js';

export const createProjectWithMembers = async ({ ownerId, payload }) => {
  return await sequelize.transaction(async (t) => {
    const members = payload.members || [];
    const userIds = members.map(m => m.userId);

    if (userIds.length) {
      const existing = await User.findAll({ where: { id: userIds }, transaction: t });
      if (existing.length !== userIds.length) {
        const err = new Error('One or more member userIds do not exist');
        err.status = 400;
        throw err;
      }
    }

    const project = await Project.create({
      name: payload.name,
      description: payload.description,
      ownerId,
      startDate: payload.startDate,
      endDate: payload.endDate
    }, { transaction: t });

    await ProjectMember.create({ projectId: project.id, userId: ownerId, role: 'manager' }, { transaction: t });

    for (const m of members) {
      await ProjectMember.create({
        projectId: project.id,
        userId: m.userId,
        role: m.role || 'contributor'
      }, { transaction: t });
    }

    return project;
  });
};

export const archiveProject = async ({ projectId }) => {
  return await sequelize.transaction(async (t) => {
    const project = await Project.findByPk(projectId, { transaction: t });
    if (!project) {
      const err = new Error('Project not found');
      err.status = 404;
      throw err;
    }

    await project.update({ status: 'archived' }, { transaction: t });

    const [affectedTasks] = await Task.update(
      { status: 'done', completedAt: new Date() },
      { where: { projectId }, transaction: t }
    );

    const removedMembers = await ProjectMember.destroy({ where: { projectId }, transaction: t });

    return { affected: { tasks: affectedTasks, members: removedMembers } };
  });
};
