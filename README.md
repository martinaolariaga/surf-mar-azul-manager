
# Surf Mar Azul – Service Manager

## Descripción

Proyecto desarrollado con Node.js para administrar los servicios de una escuela de surf llamada Surf Mar Azul.

Permite consultar, agregar, modificar y eliminar servicios mediante una clase llamada `ServiceManager`.

## Tecnologías utilizadas

- Node.js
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

Para ejecutar el proyecto:

```bash
node src/app.js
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
- `available`: disponibilidad.

## Métodos de ServiceManager

- `getServices()`: devuelve todos los servicios.
- `getServiceById(id)`: busca un servicio por su ID.
- `addService(serviceData)`: agrega un servicio y genera su ID automáticamente.
- `updateService(id, updatedData)`: modifica los datos de un servicio sin permitir cambiar su ID.
- `deleteService(id)`: elimina un servicio.

### Ejemplos de uso

```js
// Consultar todos los servicios
manager.getServices();

// Buscar un servicio
manager.getServiceById(1);

// Agregar un servicio
manager.addService({
    name: 'Clase infantil',
    description: 'Clase de surf para niños',
    duration: 60,
    price: 18000,
    category: 'Infantil',
    available: true
});

// Modificar un servicio
manager.updateService(2, {
    price: 20000
});

// Eliminar un servicio
manager.deleteService(4);
```
