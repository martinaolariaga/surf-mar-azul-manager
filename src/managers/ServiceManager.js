
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const servicesFilePath = path.join(__dirname, '../data/services.json');

class ServiceManager {

    
    async readServices() {
        const data = await fs.readFile(servicesFilePath, 'utf-8');
        return JSON.parse(data);
    }

    
    async saveServices(services) {
        await fs.writeFile(
            servicesFilePath,
            JSON.stringify(services, null, 2)
        );
    }

    
    async getServices() {
        return await this.readServices();
    }

    
    async getServiceById(id) {
        const services = await this.readServices();

        return services.find(service => service.id === id) || null;
    }

    
    async addService(serviceData) {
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

        const services = await this.readServices();

        const newId = services.length > 0
            ? Math.max(...services.map(service => service.id)) + 1
            : 1;

        const newService = {
            ...serviceData,
            id: newId
        };

        services.push(newService);

        await this.saveServices(services);

        return newService;
    }

    
    async updateService(id, updatedData) {
        const services = await this.readServices();

        const serviceIndex = services.findIndex(
            service => service.id === id
        );

        if (serviceIndex === -1) {
            return null;
        }

        const { id: ignoredId, ...dataToUpdate } = updatedData;

        services[serviceIndex] = {
            ...services[serviceIndex],
            ...dataToUpdate,
            id
        };

        await this.saveServices(services);

        return services[serviceIndex];
    }

    
    async deleteService(id) {
        const services = await this.readServices();

        const serviceIndex = services.findIndex(
            service => service.id === id
        );

        if (serviceIndex === -1) {
            return null;
        }

        const deletedService = services.splice(serviceIndex, 1)[0];

        await this.saveServices(services);

        return deletedService;
    }
}

export default ServiceManager;
