# Surf Mar Azul – API de Servicios y Reservas

## Descripción

API REST desarrollada con Node.js y Express para administrar los servicios y las reservas de una escuela de surf.

Los datos se almacenan en archivos JSON mediante FileSystem, por lo que se mantienen aunque se reinicie el servidor.

## Tecnologías utilizadas

- Node.js
- Express 5
- JavaScript (ES Modules)
- dotenv
- FileSystem

## Instalación

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` tomando como referencia `.env.example`.

## Ejecución

```bash
npm start
```

Servidor disponible en `http://localhost:8080`.

## Endpoints

### Servicios

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/services` | Obtener todos los servicios |
| GET | `/api/services/:sid` | Buscar servicio por ID |
| POST | `/api/services` | Crear servicio |
| PUT | `/api/services/:sid` | Actualizar servicio |
| DELETE | `/api/services/:sid` | Eliminar servicio |

### Reservas

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/bookings` | Crear reserva |
| GET | `/api/bookings/:bid` | Buscar reserva por ID |
| POST | `/api/bookings/:bid/services/:sid` | Agregar servicio a una reserva |

## Persistencia

Los datos se guardan en:

- `src/data/services.json`
- `src/data/bookings.json`

Los IDs se generan automáticamente. Al agregar un servicio repetido a una reserva, se incrementa su cantidad.

## Autor
Martina Olariaga
Proyecto desarrollado como parte del curso Backend 1.