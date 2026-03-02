const request = require('supertest');
const app = require('../src/app');

describe('API Estudiantes', () => {

  it('GET /api/estudiantes debería responder 200', async () => {
    const res = await request(app).get('/api/estudiantes');
    expect(res.statusCode).toBe(200);
  });

});