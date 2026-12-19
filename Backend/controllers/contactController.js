import { body, validationResult } from 'express-validator';
import Contact from '../models/Contact.js';

// Validation rules
export const contactValidationRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[6-9]\d{9}$/).withMessage('Enter a valid 10-digit Indian mobile number'),
  body('email')
    .optional({ nullable: true, checkFalsy: true })
    .isEmail().withMessage('Enter a valid email address')
    .normalizeEmail(),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters'),
];

// @desc    Submit a contact/enquiry form
// @route   POST /api/contact
// @access  Public
export const submitContact = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        success: false,
        errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
      });
    }

    const { name, phone, email, message } = req.body;
    const ipAddress = req.ip || req.socket?.remoteAddress;

    const contact = await Contact.create({
      name,
      phone,
      email: email || null,
      message,
      ipAddress,
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been received. We\'ll get back to you soon.',
      id: contact._id,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all contact submissions (admin)
// @route   GET /api/contact
// @access  Private (admin)
export const getContacts = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status && ['new', 'read', 'replied'].includes(status)) {
      filter.status = status;
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const [contacts, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      Contact.countDocuments(filter),
    ]);

    res.json({
      success: true,
      count: contacts.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: contacts,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update contact status (admin)
// @route   PUT /api/contact/:id
// @access  Private (admin)
export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status value' });
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }

    res.json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

