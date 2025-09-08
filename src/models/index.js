import sequelize from '../config/database.js';
import User from './user.model.js';
import Project from './project.model.js';
import Task from './task.model.js';

const initModels = () => {
  User.hasMany(Project, { foreignKey: 'ownerId', as: 'ownedProjects' });
  Project.belongsTo(User, { foreignKey: 'ownerId', as: 'owner' });

  Project.hasMany(Task, { foreignKey: 'projectId', as: 'tasks' });
  Task.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

  User.hasMany(Task, { foreignKey: 'assigneeId', as: 'assignedTasks' });
  Task.belongsTo(User, { foreignKey: 'assigneeId', as: 'assignee' });
};

export{
  sequelize,
  initModels,
  User,
  Project,
  Task,
};

