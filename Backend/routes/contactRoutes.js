import express from 'express';
import {
  submitContact,
  getContacts,
  updateContactStatus,
  contactValidationRules,
} from '../controllers/contactController.js';

const router = express.Router();

// Public
router.post('/', contactValidationRules, submitContact);

// Admin protected (middleware to be added in Phase 4)
router.get('/', getContacts);
router.put('/:id', updateContactStatus);

export default router;

