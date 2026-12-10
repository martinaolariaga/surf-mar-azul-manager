
import express from 'express';
import ServiceManager from './managers/ServiceManager.js';

const app = express();
const manager = new ServiceManager();

app.use(express.json());

// GET: Obtener todos los servicios y aplicar filtros
app.get('/api/services', (req, res) => {
    let services = manager.getServices();

    const { category, available } = req.query;

    if (category) {
        services = services.filter(
            service => service.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (available !== undefined) {
        services = services.filter(
            service => service.available === (available === 'true')
        );
    }

    res.status(200).json(services);
});

// GET: Obtener un servicio por ID
app.get('/api/services/:sid', (req, res) => {
    const id = Number(req.params.sid);

    console.log('ID RECIBIDO:', req.params.sid);
    console.log('ID CONVERTIDO:', id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'El ID debe ser un número entero positivo'
        });
    }

    const service = manager.getServiceById(id);

    if (!service) {
        return res.status(404).json({
            error: 'Servicio no encontrado'
        });
    }

    res.status(200).json(service);
});

// POST: Crear un servicio
app.post('/api/services', (req, res) => {
    try {
        const newService = manager.addService(req.body);
        res.status(201).json(newService);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});

// PUT: Actualizar un servicio
app.put('/api/services/:sid', (req, res) => {
    const id = Number(req.params.sid);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'El ID debe ser un número entero positivo'
        });
    }

    const updatedService = manager.updateService(id, req.body);

    if (!updatedService) {
        return res.status(404).json({
            error: 'Servicio no encontrado'
        });
    }

    res.status(200).json(updatedService);
});

// DELETE: Eliminar un servicio
app.delete('/api/services/:sid', (req, res) => {
    const id = Number(req.params.sid);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: 'El ID debe ser un número entero positivo'
        });
    }

    const deletedService = manager.deleteService(id);

    if (!deletedService) {
        return res.status(404).json({
            error: 'Servicio no encontrado'
        });
    }

    res.status(200).json({
        message: 'Servicio eliminado correctamente',
        service: deletedService
    });
});

export default app;
