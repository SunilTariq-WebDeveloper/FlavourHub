import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
    user: { type: String, required: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    guests: { type: Number, required: true },
    occasion: { type: String, default: '' },
    specialRequests: { type: String, default: '' },
    status: { type: String, default: 'pending' }
}, { timestamps: true });

// Create index for faster user queries
reservationSchema.index({ user: 1 });

export default mongoose.model('Reservation', reservationSchema);