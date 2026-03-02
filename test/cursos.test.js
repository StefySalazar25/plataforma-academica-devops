const request = require('supertest');
const app = require('../src/app');

describe('API Cursos', () => {

  it('GET /api/cursos debería responder 200', async () => {
    const res = await request(app).get('/api/cursos');
    expect(res.statusCode).toBe(200);
  });

});