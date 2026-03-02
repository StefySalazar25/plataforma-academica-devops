const request = require('supertest');
const app = require('../src/app');

describe('API Matrículas', () => {

  it('GET /api/matriculas debería responder 200', async () => {
    const res = await request(app).get('/api/matriculas');
    expect(res.statusCode).toBe(200);
  });

});