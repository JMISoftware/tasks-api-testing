const request = require('supertest');
const { crearApp } = require('../src/app');

let api;
beforeEach(() => { api = request(crearApp()); });

test('ciclo completo de una tarea', async () => {
  const { body } = await api.post('/tasks').send({ title: 'Probar' }).expect(201);
  expect(body).toEqual({ id: 1, title: 'Probar', done: false });
  await api.patch('/tasks/1').send({ done: true }).expect(200, { ...body, done: true });
  await api.get('/tasks').expect(200, [{ ...body, done: true }]);
  await api.delete('/tasks/1').expect(204);
  await api.get('/tasks/1').expect(404);
});

test.each([{}, { title: '   ' }, { title: 123 }])('rechaza el alta inválida %o', async (datos) => {
  await api.post('/tasks').send(datos).expect(400);
});

test('rechaza un done que no es booleano', async () => {
  await api.post('/tasks').send({ title: 'x' }).expect(201);
  await api.patch('/tasks/1').send({ done: 'si' }).expect(400);
});
