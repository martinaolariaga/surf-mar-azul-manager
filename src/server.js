import app from './app.js';
import { PORT } from './config/env.config.js';

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});