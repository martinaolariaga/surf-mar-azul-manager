
import servicesData from '../data/services.json' with { type: 'json' };

class ServiceManager {
    constructor() {
        this.services = servicesData;
    }

    getServices() {
        return this.services;
    }

    getServiceById(id) {
        return this.services.find(service => service.id === id) || null;
    }

    addService(serviceData) {
        const requiredFields = [
            'name',
            'description',
            'duration',
            'price',
            'category',
            'available'
        ];

        const hasAllFields = requiredFields.every(
            field => serviceData[field] !== undefined &&
                     serviceData[field] !== null
        );

        if (!hasAllFields) {
            throw new Error('Faltan datos obligatorios para crear el servicio');
        }

        const newId = this.services.length > 0
            ? Math.max(...this.services.map(service => service.id)) + 1
            : 1;

        const newService = {
            id: newId,
            ...serviceData
        };

        this.services.push(newService);

        return newService;
    }

    updateService(id, updatedData) {
    const serviceIndex = this.services.findIndex(
        service => service.id === id
    );

    if (serviceIndex === -1) {
        return null;
    }

    const { id: ignoredId, ...dataToUpdate } = updatedData;

    this.services[serviceIndex] = {
        ...this.services[serviceIndex],
        ...dataToUpdate,
        id
    };

    return this.services[serviceIndex];
}

 deleteService(id) {
    const serviceIndex = this.services.findIndex(
        service => service.id === id
    );

    if (serviceIndex === -1) {
        return null;
    }

    return this.services.splice(serviceIndex, 1)[0];
}
}

export default ServiceManager;