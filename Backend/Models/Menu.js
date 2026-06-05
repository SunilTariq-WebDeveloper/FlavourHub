import mongoose from 'mongoose';
const menuItemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    popular: { type: Boolean, default: false },
    dietary: [String],
    prepTime: String,
    rating: { type: Number, default: 4 },
    inStock: { type: Boolean, default: true },
});
{ timestamps: true }

export default mongoose.model('MenuItem', menuItemSchema);