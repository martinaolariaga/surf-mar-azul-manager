# Surf Mar Azul – Service Manager API

## Descripción

Proyecto desarrollado con Node.js y Express para administrar los servicios de una escuela de surf llamada Surf Mar Azul.

Permite consultar, filtrar, agregar, modificar y eliminar servicios mediante una API REST, utilizando una clase llamada `ServiceManager`.

Los servicios se almacenan en memoria durante la ejecución del servidor.

## Tecnologías utilizadas

- Node.js
- Express 5
- JavaScript (ESM)
- dotenv
- JSON

## Instalación

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` a partir de `.env.example` y configurar las variables:

```env
PORT=8080
NODE_ENV=development
```

## Ejecución

Para iniciar el servidor:

```bash
npm start
```

El servidor estará disponible en:

```text
http://localhost:8080
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| PORT | Puerto de la aplicación |
| NODE_ENV | Entorno de ejecución |

## Recurso: Services

Cada servicio contiene los siguientes campos:

- `id`: identificador único.
- `name`: nombre del servicio.
- `description`: descripción.
- `duration`: duración en minutos.
- `price`: precio.
- `category`: categoría.
- `maxStudents`: cantidad máxima de alumnos permitidos por clase grupal (6 alumnos).
- `available`: disponibilidad.

## Endpoints REST

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/services` | Obtiene todos los servicios. |
| GET | `/api/services?category=Grupal` | Filtra por categoría. |
| GET | `/api/services?available=true` | Filtra por disponibilidad. |
| GET | `/api/services?category=Grupal&available=true` | Filtra por categoría y disponibilidad. |
| GET | `/api/services/:sid` | Busca un servicio por ID. |
| POST | `/api/services` | Crea un nuevo servicio. |
| PUT | `/api/services/:sid` | Modifica un servicio existente. |
| DELETE | `/api/services/:sid` | Elimina un servicio. |

### Ejemplos de peticiones

**GET – Obtener todos los servicios**

```http
GET http://localhost:8080/api/services
```

**GET – Buscar por ID**

```http
GET http://localhost:8080/api/services/2
```

**POST – Crear un servicio**

```json
{
  "name": "Clase infantil",
  "description": "Clase de surf para niños",
  "duration": 60,
  "price": 18000,
  "category": "Infantil",
  "available": true
}
```

El ID se genera automáticamente.

**PUT – Modificar un servicio**

```json
{
  "price": 22000
}
```

**DELETE – Eliminar un servicio**

```http
DELETE http://localhost:8080/api/services/2
```

## Códigos de respuesta HTTP

- `200`: petición exitosa.
- `201`: servicio creado correctamente.
- `400`: datos obligatorios faltantes o identificador inválido.
- `404`: servicio no encontrado.

Ejemplo de respuesta para un identificador inválido:

```json
{
  "error": "El ID debe ser un número entero positivo"
}
```

## ServiceManager

La clase `ServiceManager` contiene la lógica para administrar los servicios:

- `getServices()`: devuelve todos los servicios.
- `getServiceById(id)`: busca un servicio por su ID.
- `addService(serviceData)`: agrega un servicio y genera su ID automáticamente.
- `updateService(id, updatedData)`: modifica los datos de un servicio sin permitir cambiar su ID.
- `deleteService(id)`: elimina un servicio.