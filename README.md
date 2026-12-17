# Surf Mar Azul – API de Servicios y Reservas

## Descripción

API REST desarrollada con Node.js y Express para administrar los servicios y las reservas de una escuela de surf.

El proyecto utiliza una estructura modular con routers, controllers y managers para separar las responsabilidades.

Los datos se almacenan en archivos JSON mediante FileSystem, por lo que se mantienen aunque se reinicie el servidor.

## Tecnologías utilizadas

- Node.js
- Express 5
- JavaScript (ES Modules)
- dotenv
- FileSystem

## Instalación

1. Clonar el repositorio.
2. Instalar las dependencias con npm install.
3. Opcionalmente, crear un archivo .env tomando como referencia .env.example.

## Ejecución

Ejecutar npm start para iniciar el servidor.

La API estará disponible en http://localhost:8080.

## Endpoints

### Servicios

- GET /api/services: obtener todos los servicios. Permite filtrar por categoría y disponibilidad.
- GET /api/services/:sid: buscar un servicio por ID.
- POST /api/services: crear un servicio.
- PUT /api/services/:sid: actualizar un servicio.
- DELETE /api/services/:sid: eliminar un servicio.

### Reservas

- POST /api/bookings: crear una reserva.
- GET /api/bookings/:bid: buscar una reserva por ID.
- POST /api/bookings/:bid/services/:sid: agregar un servicio a una reserva.

## Persistencia

Los datos se guardan en los archivos services.json y bookings.json, ubicados en src/data.

Los IDs se generan automáticamente. Al agregar un servicio repetido a una reserva, se incrementa su cantidad sin duplicar el objeto.

## Autor

Martina Olariaga

Proyecto desarrollado como parte del curso Backend 1.