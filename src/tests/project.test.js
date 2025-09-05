import request from 'supertest';
import app from '../src/app.js';
import { sequelize } from '../src/models/index.js';

let token;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const res = await request(app).post('/api/auth/register').send({
    email: 'owner@example.com',
    password: 'Password123',
    firstName: 'Owner',
    lastName: 'User'
  });

  token = res.body.data.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Project API', () => {
  it('should create a project', async () => {
    const res = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'New Project', description: 'Test project' });

    expect(res.statusCode).toBe(201);
    expect(res.body.data.project.name).toBe('New Project');
  });

  it('should archive a project', async () => {
    const project = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Archive Project' });

    const projectId = project.body.data.project.id;

    const res = await request(app)
      .delete(`/api/projects/${projectId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data.message).toBe('Project archived successfully');
  });
});
