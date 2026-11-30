import express from 'express'
import {
    createReservation,
    getAllReservations,
    updateReservationStatus,
    cancelReservation,
    getMyReservations
} from '../Controllers/reservationController.js';

const router = express.Router();

router.post('/', createReservation);
router.get('/all', getAllReservations);
router.get('/my-reservations', getMyReservations);
router.put('/update/:id', updateReservationStatus);
router.delete('/:id', cancelReservation);

export default router;