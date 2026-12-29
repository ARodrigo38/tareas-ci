const http = require('node:http');

function resumen(tareas) {
  const completas = tareas.filter(t => t.lista).length;
  return {total: tareas.length, completas, pendientes: tareas.length - completas};
}

function responder(req, res) {
  const rutas = new Map([
    ['/', {proyecto: 'Tareas CI', resumen: '/resumen'}],
    ['/health', {estado: 'ok'}],
    ['/resumen', resumen([{lista: true}, {lista: false}])]
  ]);
  const datos = rutas.get(req.url);
  res.writeHead(datos ? 200 : 404, {'Content-Type': 'application/json'});
  res.end(JSON.stringify(datos || {error: 'Ruta desconocida'}));
  console.log(req.method, res.statusCode);
}

if (require.main === module) {
  http.createServer(responder).listen(8080, () => console.log('Tareas CI en puerto 8080'));
}
module.exports = {resumen, responder};
