import dotenv from 'dotenv';


dotenv.config();


const requiredEnvVariables = ['PORT', 'NODE_ENV'];

requiredEnvVariables.forEach((variable) => {
    if (!process.env[variable]) {
        throw new Error(`Falta configurar la variable de entorno: ${variable}`);
    }
});


export const PORT = process.env.PORT;
export const NODE_ENV = process.env.NODE_ENV;