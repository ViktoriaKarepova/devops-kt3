const request = require('supertest');
const app = require('../index');

describe('Маршруты приложения', () => {
  test('GET / возвращает KT3 App', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('KT3 App');
  });

  test('GET /health возвращает status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.body.status).toBe('ok');
  });
});
