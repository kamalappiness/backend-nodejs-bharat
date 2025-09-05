import request from 'supertest';
import app from '../src/app.js';
import { sequelize, User } from '../src/models/index.js';

beforeAll(async () => {
  await sequelize.sync({ force: true }); // reset DB
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth API', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'Password123',
        firstName: 'Test',
        lastName: 'User'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe('test@example.com');
    expect(res.body.data.token).toBeDefined();
  });

  it('should not allow duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@example.com',
        password: 'Password123',
        firstName: 'Another',
        lastName: 'User'
      });

    expect(res.statusCode).toBe(409);
  });
});
