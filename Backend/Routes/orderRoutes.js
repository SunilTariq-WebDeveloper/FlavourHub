import express from 'express';
import {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
    updatePaymentStatus,
    updateBothStatuses,
    cancelOrder
} from '../controllers/orderController.js';

const router = express.Router();
router.post('/', createOrder);
router.get('/my-orders', getMyOrders);
router.get('/all', getAllOrders);
router.get('/:id', getOrderById);
router.put('/:id/status', updateOrderStatus);
router.put('/:id/payment-status', updatePaymentStatus);
router.put('/:id/both-status', updateBothStatuses);
router.put('/:id/cancel', cancelOrder);

export default router;