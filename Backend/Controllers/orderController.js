import Order from '../Models/Order.js';
import { getAuth } from '@clerk/express'; 

const generateOrderNumber = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `ORD-${year}${month}${day}-${random}`;
};

export const createOrder = async (req, res) => {
    try {

        const { customerDetails, items, paymentMethod, subtotal, deliveryFee, tax, totalAmount } = req.body;
        const { userId } = getAuth(req);
        console.log("User ID from getAuth:", userId);

        const order = await Order.create({
            user: userId || null,
            orderNumber: generateOrderNumber(),
            customerDetails: {
                firstName: customerDetails?.firstName || "Guest",
                lastName: customerDetails?.lastName || "",
                email: customerDetails?.email || "guest@example.com",
                phone: customerDetails?.phone || "N/A",
                address: customerDetails?.address || "N/A",
                city: customerDetails?.city || "N/A",
                postalCode: customerDetails?.postalCode || "00000",
                notes: customerDetails?.notes || ""
            },
            items: items || [],
            paymentMethod: paymentMethod || "cod",
            subtotal: Number(subtotal) || 0,
            deliveryFee: Number(deliveryFee) || 3.99,
            tax: Number(tax) || 0,
            totalAmount: Number(totalAmount) || 0
        });

        res.status(201).json({
            success: true,
            data: order,
            message: 'Order placed successfully'
        });
    } catch (error) {
        console.error("❌ Order creation error:", error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getMyOrders = async (req, res) => {
    try {
        const { userId } = getAuth(req);

        console.log("=== DEBUG: Getting user orders ===");
        console.log("User ID from getAuth:", userId);

        if (!userId) {
            return res.status(401).json({
                success: false,
                error: 'Not authenticated - User ID not found'
            });
        }

        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });

        console.log(`Found ${orders.length} orders for user ${userId}`);

        res.status(200).json({
            success: true,
            data: orders
        });
    } catch (error) {
        console.error('Error fetching user orders:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: orders });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus: status },
            { new: true }
        );
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const updatePaymentStatus = async (req, res) => {
    try {
        const { paymentStatus } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { paymentStatus },
            { new: true }
        );
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const updateBothStatuses = async (req, res) => {
    try {
        const { orderStatus, paymentStatus } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus, paymentStatus },
            { new: true }
        );
        res.status(200).json({ success: true, data: order });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const cancelOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, error: 'Order not found' });
        }
        if (order.orderStatus !== 'pending') {
            return res.status(400).json({ success: false, error: 'Only pending orders can be cancelled' });
        }
        order.orderStatus = 'cancelled';
        await order.save();
        res.status(200).json({ success: true, message: 'Order cancelled successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};