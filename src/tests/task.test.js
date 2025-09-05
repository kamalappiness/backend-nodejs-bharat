import request from 'supertest';
import app from '../src/app.js';
import { sequelize } from '../src/models/index.js';

let token;
let projectId;
let taskId;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const reg = await request(app).post('/api/auth/register').send({
    email: 'tasker@example.com',
    password: 'Password123',
    firstName: 'Task',
    lastName: 'User'
  });
  token = reg.body.data.token;

  const proj = await request(app)
    .post('/api/projects')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Task Project' });
  projectId = proj.body.data.project.id;

  const task = await request(app)
    .post('/api/tasks') // if you later add createTask endpoint
    .set('Authorization', `Bearer ${token}`)
    .send({ projectId, title: 'First Task' });
  taskId = task.body.data.id;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Task API', () => {
  it('should list tasks with filters', async () => {
    const res = await request(app)
      .get(`/api/tasks?projectId=${projectId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.tasks).toBeInstanceOf(Array);
  });

  it('should bulk update task status', async () => {
    const res = await request(app)
      .patch('/api/tasks/bulk-status')
      .set('Authorization', `Bearer ${token}`)
      .send({ updates: [{ taskId, status: 'done' }] });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.success[0].to).toBe('done');
  });
});
