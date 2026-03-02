const request = require('supertest');
const app = require('../src/app');

describe('API Docentes', () => {

  it('GET /api/docentes debería responder 200', async () => {
    const res = await request(app).get('/api/docentes');
    expect(res.statusCode).toBe(200);
  });

});