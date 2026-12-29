# Tareas CI

Proyecto final de integración y entrega continuas con GitHub Actions y OpenShift Pipelines.
La API de demostración en Node.js resume el estado de dos tareas de ejemplo.
GET / identifica el proyecto, GET /resumen devuelve los totales y GET /health informa el estado.
La aplicación escucha en el puerto 8080 y escribe los registros en la salida estándar.

## Desarrollo local

Con Node.js 24 y npm, ejecuta los siguientes comandos.

```sh
npm ci
npm run lint
npm test
npm start
```

## Integración y despliegue

GitHub Actions instala dependencias, ejecuta ESLint y corre Jest en cada push y pull request.
El despliegue se inicia manualmente con run.sh. Tekton limpia la carpeta repo del PVC dedicado,
clona main, repite las validaciones, construye la imagen con OpenShift Builds y despliega
la aplicación usando el digest de la imagen. Ejecuta una sola instancia del pipeline a la vez.

Consulta [la guía de entrega](ENTREGA.md) para publicar y recoger las evidencias.
