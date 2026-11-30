import express from 'express';
import {
    createContact,
    getAllContacts,
    getContactById,
    updateContactStatus,
    deleteContact
} from '../Controllers/contactController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.post('/', createContact);

router.get('/all', protect,  getAllContacts);
router.get('/:id', protect,  getContactById);
router.put('/:id/status', protect,  updateContactStatus);
router.delete('/:id', protect, deleteContact);

export default router;