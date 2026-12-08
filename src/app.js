import ServiceManager from './managers/ServiceManager.js';
import { PORT, NODE_ENV } from './config/env.config.js';


const manager = new ServiceManager();

console.log('SURF MAR AZUL');
console.log('Puerto:', PORT);
console.log('Entorno:', NODE_ENV);


console.log('\n--- TODOS LOS SERVICIOS ---');
console.log(manager.getServices());


console.log('\n--- BUSCAR SERVICIO ID 2 ---');
console.log(manager.getServiceById(2));


console.log('\n--- AGREGAR SERVICIO ---');
console.log(manager.addService({
    name: 'Clase infantil',
    description: 'Clase de surf para niños',
    duration: 60,
    price: 18000,
    category: 'Infantil',
    available: true
}));


console.log('\n--- MODIFICAR SERVICIO ---');
console.log(manager.updateService(2, {
    price: 20000
}));


console.log('\n--- ELIMINAR SERVICIO ---');
console.log(manager.deleteService(4));