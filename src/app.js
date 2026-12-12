import express from 'express';
import servicesRouter from './routes/services.router.js';
import bookingsRouter from './routes/bookings.router.js';

const app = express();


app.use(express.json());


app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);


app.get('/', (req, res) => {
    res.send('API Surf Mar Azul funcionando');
});

export default app;