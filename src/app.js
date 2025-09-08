import express, { json } from 'express';
import helmet from 'helmet';
import { config } from 'dotenv';
config();
import { sequelize, initModels } from './models/index.js';
import authRoutes from './routes/auth.routes.js';
import projectRoutes from './routes/project.routes.js';
import taskRoutes from './routes/task.routes.js';
import errorMiddleware from './middleware/error.middleware.js';

const app = express();
app.use(helmet());
app.use(json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

// error handler
app.use(errorMiddleware);

// DB
const PORT = process.env.PORT || 3000;
const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('DB connected');
    initModels();
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();

export default app;
