import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
    user: { type: String, required: true },
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});
reviewSchema.index({ user: 1, menuItemId: 1 }, { unique: true });

export default mongoose.model('Review', reviewSchema);