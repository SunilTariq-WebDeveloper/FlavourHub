import express from 'express';
import {
    getMenuItems,
    getMenuItem,
    createMenuItem,
    updateMenuItem,
    deleteMenuItem
} from '../Controllers/menuController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getMenuItems);
router.get('/:id', getMenuItem);
router.post('/', createMenuItem);
router.put('/:id', protect, updateMenuItem);
router.delete('/:id', deleteMenuItem);

export default router;