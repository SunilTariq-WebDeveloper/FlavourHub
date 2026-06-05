import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: {
        street: String,
        city: String,
        postalCode: String,
        country: { type: String, default: 'Pakistan' }
    },
    role: { type: String, default: 'user' },
    avatar: String,
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);