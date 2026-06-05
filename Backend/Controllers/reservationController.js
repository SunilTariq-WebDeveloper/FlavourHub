import Reservation from '../models/Reservation.js';
import { getAuth } from '@clerk/express';
export const createReservation = async (req, res) => {
    try {
        const { userId } = getAuth(req);

        console.log("Creating reservation for user:", userId); 

        if (!userId) {
            return res.status(401).json({
                success: false,
                error: 'Not authenticated - Please login first'
            });
        }

        const { name, email, phone, date, time, guests, occasion, specialRequests } = req.body;

        
        if (!name || !email || !phone || !date || !time || !guests) {
            return res.status(400).json({
                success: false,
                error: 'All fields are required'
            });
        }
        const reservation = await Reservation.create({
            user: userId,  
            name,
            email,
            phone,
            date,
            time,
            guests: Number(guests),
            occasion: occasion || '',
            specialRequests: specialRequests || '',
            status: 'pending'
        });

        console.log("Reservation created successfully:", reservation);

        res.status(201).json({
            success: true,
            data: reservation,
            message: 'Reservation created successfully! We will contact you soon.'
        });
    } catch (error) {
        console.error('Create reservation error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getMyReservations = async (req, res) => {
    try {
        const { userId } = getAuth(req);

        console.log("Fetching reservations for user:", userId);

        if (!userId) {
            return res.status(401).json({
                success: false,
                error: 'Not authenticated'
            });
        }

        const reservations = await Reservation.find({ user: userId }).sort({ createdAt: -1 });

        console.log(`Found ${reservations.length} reservations`);

        res.status(200).json({
            success: true,
            data: reservations,
            count: reservations.length
        });
    } catch (error) {
        console.error('Error fetching user reservations:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
export const getAllReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: reservations });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
export const updateReservationStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const reservation = await Reservation.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        res.status(200).json({ success: true, data: reservation });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const cancelReservation = async (req, res) => {
    try {
        const { userId } = getAuth(req);
        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({ success: false, error: 'Reservation not found' });
        }
        if (reservation.user !== userId) {
            return res.status(403).json({
                success: false,
                error: 'Not authorized to cancel this reservation'
            });
        }

        await Reservation.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Reservation cancelled successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};