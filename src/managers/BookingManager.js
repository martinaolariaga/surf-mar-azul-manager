import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const bookingsFilePath = path.join(__dirname, '../data/bookings.json');

class BookingManager {

    
   async readBookings() {
    try {
        const data = await fs.readFile(bookingsFilePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await fs.writeFile(bookingsFilePath, '[]');
            return [];
        }

        throw error;
    }
}

    
    async saveBookings(bookings) {
        await fs.writeFile(
            bookingsFilePath,
            JSON.stringify(bookings, null, 2)
        );
    }


    async createBooking(bookingData) {
        const requiredFields = [
            'clientName',
            'clientEmail',
            'date',
            'time',
            'status'
        ];

        const hasAllFields = requiredFields.every(
            field => bookingData[field] !== undefined &&
                     bookingData[field] !== null &&
                     bookingData[field] !== ''
        );

        if (!hasAllFields) {
            throw new Error('Faltan datos obligatorios para crear la reserva');
        }

        const bookings = await this.readBookings();

        const newId = bookings.length > 0
            ? Math.max(...bookings.map(booking => booking.id)) + 1
            : 1;

        const {
            id: ignoredId,
            services: ignoredServices,
            ...bookingDataToSave
        } = bookingData;

        const newBooking = {
            ...bookingDataToSave,
            id: newId,
            services: []
        };

        bookings.push(newBooking);

        await this.saveBookings(bookings);

        return newBooking;
    }


    async getBookingById(id) {
        const bookings = await this.readBookings();

        return bookings.find(booking => booking.id === id) || null;
    }

    async addServiceToBooking(bookingId, serviceId) {
        const bookings = await this.readBookings();

        const booking = bookings.find(
            booking => booking.id === bookingId
        );

        if (!booking) {
            return null;
        }

        if (!Array.isArray(booking.services)) {
            booking.services = [];
        }

        const existingService = booking.services.find(
            item => item.service === serviceId
        );

        if (existingService) {
            existingService.quantity++;
        } else {
            booking.services.push({
                service: serviceId,
                quantity: 1
            });
        }

        await this.saveBookings(bookings);

        return booking;
    }
}

export default BookingManager;