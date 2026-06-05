import mongoose from 'mongoose';
const orderSchema = new mongoose.Schema({
    user: { type: String, default: null },
    orderNumber: { type: String, unique: true },
    customerDetails: {
        firstName: { type: String, default: "Guest" },
        lastName: { type: String, default: "" },
        email: { type: String, default: "guest@example.com" },
        phone: { type: String, default: "N/A" },
        address: { type: String, default: "N/A" },
        city: { type: String, default: "N/A" },
        postalCode: { type: String, default: "00000" },
        notes: { type: String, default: "" }
    },
    items: [{
        menuItemId: { type: String },
        name: String,
        price: Number,
        quantity: Number,
        image: String
    }],
    paymentMethod: { type: String, default: 'cod' },
    paymentStatus: { type: String, default: 'pending' },
    orderStatus: { type: String, default: 'pending' },
    subtotal: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 3.99 },
    tax: { type: Number, default: 0 },
    totalAmount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Order', orderSchema);