import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Project = sequelize.define('Project', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  ownerId: { type: DataTypes.UUID, allowNull: false },
  status: { type: DataTypes.ENUM('planning','active','completed','archived'), defaultValue: 'planning' },
  startDate: { type: DataTypes.DATEONLY },
  endDate: { type: DataTypes.DATEONLY }
}, {
  tableName: 'projects'
});

export default Project;
