import { Router } from 'express';
import ServiceManager from '../managers/ServiceManager.js';

const router = Router();
const serviceManager = new ServiceManager();


router.get('/', async (req, res) => {
    try {
        const services = await serviceManager.getServices();
        res.status(200).json(services);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:sid', async (req, res) => {
    try {
        const id = Number(req.params.sid);
        const service = await serviceManager.getServiceById(id);

        if (!service) {
            return res.status(404).json({ error: 'Servicio no encontrado' });
        }

        res.status(200).json(service);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newService = await serviceManager.addService(req.body);
        res.status(201).json(newService);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

router.put('/:sid', async (req, res) => {
    try {
        const id = Number(req.params.sid);
        const updatedService = await serviceManager.updateService(id, req.body);

        if (!updatedService) {
            return res.status(404).json({ error: 'Servicio no encontrado' });
        }

        res.status(200).json(updatedService);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.delete('/:sid', async (req, res) => {
    try {
        const id = Number(req.params.sid);
        const deletedService = await serviceManager.deleteService(id);

        if (!deletedService) {
            return res.status(404).json({ error: 'Servicio no encontrado' });
        }

        res.status(200).json({
            message: 'Servicio eliminado correctamente',
            service: deletedService
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;