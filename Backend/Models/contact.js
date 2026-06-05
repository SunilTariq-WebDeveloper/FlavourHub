import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
        type: String,
        enum: ['unread', 'read', 'replied'],
        default: 'unread'
    },
    repliedBy: { type: String, default: null },
    replyMessage: { type: String, default: null },
    repliedAt: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Contact', contactSchema);