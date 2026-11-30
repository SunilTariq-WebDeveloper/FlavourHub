import express from 'express';
import {
    createReview,
    getReviewsByMenuItem,
    checkUserReview,
    getUserReviews,
    updateReview,
    deleteReview
} from '../Controllers/reviewController.js';

const router = express.Router();

router.post('/', createReview);
router.get('/menu-item/:menuItemId', getReviewsByMenuItem);
router.get('/check/:menuItemId', checkUserReview);
router.get('/my-reviews', getUserReviews);
router.put('/:reviewId', updateReview);
router.delete('/:reviewId', deleteReview);

export default router;