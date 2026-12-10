import express from 'express';
import ServiceManager from '../managers/ServiceManager.js';

const router = express.Router();


const manager = new ServiceManager();

router.get('/', (req, res) => {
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

router.get('/:sid', (req, res) => {
    const id = Number(req.params.sid);

    const service = manager.getServiceById(id);

    if (!service) {
        return res.status(404).json({
            error: 'Servicio no encontrado'
        });
    }

    res.status(200).json(service);
});


router.post('/', (req, res) => {
    try {
        const newService = manager.addService(req.body);

        res.status(201).json(newService);

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});



router.put('/:sid', (req, res) => {
    const id = Number(req.params.sid);

    const updatedService = manager.updateService(id, req.body);

    if (!updatedService) {
        return res.status(404).json({
            error: 'Servicio no encontrado'
        });
    }

    res.status(200).json(updatedService);
});


router.delete('/:sid', (req, res) => {
    const id = Number(req.params.sid);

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

export default router;