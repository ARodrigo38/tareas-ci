const {resumen, responder} = require('./server');

test('lista vacía', () => {
  expect(resumen([])).toEqual({total: 0, completas: 0, pendientes: 0});
});
test('cuenta las tareas por estado', () => {
  expect(resumen([{lista: true}, {lista: false}, {lista: true}]))
    .toEqual({total: 3, completas: 2, pendientes: 1});
});
test.each([
  ['/', 200, {proyecto: 'Tareas CI', resumen: '/resumen'}],
  ['/health', 200, {estado: 'ok'}],
  ['/resumen', 200, {total: 2, completas: 1, pendientes: 1}],
  ['/otra', 404, {error: 'Ruta desconocida'}]
])('GET %s', (url, status, body) => {
  const res = {writeHead: jest.fn(), end: jest.fn()};
  responder({method: 'GET', url}, res);
  expect(res.writeHead).toHaveBeenCalledWith(status, {'Content-Type': 'application/json'});
  expect(JSON.parse(res.end.mock.calls[0][0])).toEqual(body);
});
