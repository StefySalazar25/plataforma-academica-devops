const request = require('supertest');
const app = require('../src/app');

describe('API Calificaciones', () => {

  it('GET /api/calificaciones debería responder 200', async () => {
    const res = await request(app).get('/api/calificaciones');
    expect(res.statusCode).toBe(200);
  });

});