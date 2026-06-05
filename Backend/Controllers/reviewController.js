import mongoose from 'mongoose';
import Review from '../Models/Review.js';
import MenuItem from '../Models/Menu.js';
import { getAuth } from '@clerk/express';
export const createReview = async (req, res) => {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({ success: false, error: 'Not authenticated' });
        }

        const { menuItemId, rating, comment, userName, userEmail } = req.body;
        if (!menuItemId || !rating || !comment) {
            return res.status(400).json({ success: false, error: 'All fields are required' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ success: false, error: 'Rating must be between 1 and 5' });
        }
        const menuItem = await MenuItem.findById(menuItemId);
        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }
        const existingReview = await Review.findOne({ user: userId, menuItemId });
        if (existingReview) {
            return res.status(400).json({
                success: false,
                error: 'You have already reviewed this item. You can only review once.'
            });
        }
        const review = await Review.create({
            user: userId,
            userName: userName || 'User',
            userEmail: userEmail || 'user@example.com',
            menuItemId,
            rating,
            comment,
            status: 'approved'
        });

        // Update menu item average rating
        await updateMenuItemRating(menuItemId);

        res.status(201).json({
            success: true,
            data: review,
            message: 'Review submitted successfully!'
        });
    } catch (error) {
        console.error('Create review error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
export const getReviewsByMenuItem = async (req, res) => {
    try {
        const { menuItemId } = req.params;
        const { page = 1, limit = 10 } = req.query;

        const reviews = await Review.find({ menuItemId })
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        const total = await Review.countDocuments({ menuItemId });
        const aggregationResult = await Review.aggregate([
            { $match: { menuItemId: new mongoose.Types.ObjectId(menuItemId) } },
            { $group: { _id: null, avgRating: { $avg: '$rating' }, totalReviews: { $sum: 1 } } }
        ]);

        const avgRating = aggregationResult[0]?.avgRating || 0;
        const totalReviewsCount = aggregationResult[0]?.totalReviews || 0;

        console.log("Menu Item ID:", menuItemId);
        console.log("Total Reviews Count:", totalReviewsCount);
        console.log("Reviews found:", reviews.length);

        res.status(200).json({
            success: true,
            data: reviews,
            total: total,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            averageRating: avgRating,
            totalReviews: totalReviewsCount
        });
    } catch (error) {
        console.error('Get reviews error:', error);
        res.status(500).json({
            success: false,
            error: error.message,
            totalReviews: 0,
            averageRating: 0,
            data: []
        });
    }
};
export const checkUserReview = async (req, res) => {
    try {
        const { userId } = getAuth(req);
        const { menuItemId } = req.params;

        if (!userId) {
            return res.status(401).json({ success: false, error: 'Not authenticated' });
        }

        const existingReview = await Review.findOne({ user: userId, menuItemId });

        res.status(200).json({
            success: true,
            hasReviewed: !!existingReview,
            review: existingReview
        });
    } catch (error) {
        console.error('Check user review error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
export const getUserReviews = async (req, res) => {
    try {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({ success: false, error: 'Not authenticated' });
        }

        const reviews = await Review.find({ user: userId })
            .populate('menuItemId', 'name image price')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: reviews });
    } catch (error) {
        console.error('Get user reviews error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
export const updateReview = async (req, res) => {
    try {
        const { userId } = getAuth(req);
        const { reviewId } = req.params;
        const { rating, comment } = req.body;

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({ success: false, error: 'Review not found' });
        }

        if (review.user !== userId) {
            return res.status(403).json({ success: false, error: 'You can only update your own reviews' });
        }

        review.rating = rating || review.rating;
        review.comment = comment || review.comment;
        review.updatedAt = new Date();
        await review.save();

        await updateMenuItemRating(review.menuItemId);

        res.status(200).json({ success: true, data: review });
    } catch (error) {
        console.error('Update review error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

export const deleteReview = async (req, res) => {
    try {
        const { userId } = getAuth(req);
        const { reviewId } = req.params;

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({ success: false, error: 'Review not found' });
        }

        if (review.user !== userId) {
            return res.status(403).json({ success: false, error: 'You can only delete your own reviews' });
        }

        await review.deleteOne();
        await updateMenuItemRating(review.menuItemId);

        res.status(200).json({ success: true, message: 'Review deleted successfully' });
    } catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};

async function updateMenuItemRating(menuItemId) {
    try {
        const result = await Review.aggregate([
            { $match: { menuItemId: new mongoose.Types.ObjectId(menuItemId) } },
            { $group: { _id: null, avgRating: { $avg: '$rating' }, totalReviews: { $sum: 1 } } }
        ]);

        const avgRating = result[0]?.avgRating || 0;
        const totalReviews = result[0]?.totalReviews || 0;

        await MenuItem.findByIdAndUpdate(menuItemId, {
            rating: Math.round(avgRating * 10) / 10,
            totalReviews
        });
    } catch (error) {
        console.error('Update menu item rating error:', error);
    }
}