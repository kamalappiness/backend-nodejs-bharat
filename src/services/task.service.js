import { Task, Project, User, sequelize } from '../models/index.js';
import { Op } from 'sequelize';

export const getTasks = async (query) => {
  const limit = Math.min(Number(query.limit) || 20, 100);
  const offset = Number(query.offset) || 0;

  const where = {};
  if (query.projectId) where.projectId = query.projectId;
  if (query.assigneeId) where.assigneeId = query.assigneeId;
  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.dueDateFrom || query.dueDateTo) {
    where.dueDate = {};
    if (query.dueDateFrom) where.dueDate[Op.gte] = query.dueDateFrom;
    if (query.dueDateTo) where.dueDate[Op.lte] = query.dueDateTo;
  }

  const orderField = query.sortBy || 'createdAt';
  const orderDir = query.order?.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

  const { rows: tasks, count: total } = await Task.findAndCountAll({
    where,
    include: [
      { model: Project, as: 'project', attributes: ['id', 'name'] },
      { model: User, as: 'assignee', attributes: ['id', 'firstName', 'lastName', 'email'] }
    ],
    order: [[orderField, orderDir]],
    limit,
    offset
  });

  return {
    tasks,
    pagination: { total, limit, offset, pages: Math.ceil(total / limit) }
  };
};

export const bulkUpdateStatus = async ({ updates }) => {
  return await sequelize.transaction(async (t) => {
    const result = { success: [], failed: [] };

    for (const u of updates) {
      const task = await Task.findByPk(u.taskId, { transaction: t });
      if (!task) {
        result.failed.push({ taskId: u.taskId, reason: 'Not found' });
        continue;
      }

      try {
        const prevStatus = task.status;
        await task.update(
          { status: u.status, completedAt: u.status === 'done' ? new Date() : null },
          { transaction: t }
        );
        result.success.push({ taskId: u.taskId, from: prevStatus, to: u.status });
      } catch (err) {
        result.failed.push({ taskId: u.taskId, reason: err.message });
      }
    }

    return result;
  });
};
