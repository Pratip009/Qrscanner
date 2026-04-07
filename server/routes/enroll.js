const express = require('express');
const { body, validationResult } = require('express-validator');
const Enrollment = require('../models/Enrollment');
const { sendEnrollmentConfirmation } = require('../middleware/emailService');
const { enrollmentLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Validation rules
const enrollmentValidationRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s'-]+$/).withMessage('Name can only contain letters, spaces, hyphens, and apostrophes'),

  body('contactNumber')
    .trim()
    .notEmpty().withMessage('Contact number is required')
    .matches(/^[+]?[\d\s\-().]{7,20}$/).withMessage('Please provide a valid contact number'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
];

// POST /api/enroll
router.post('/', enrollmentLimiter, enrollmentValidationRules, async (req, res) => {
  try {
    // 1. Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
      });
    }

    const { name, contactNumber, email } = req.body;

    // 2. Check for duplicate email
    const existing = await Enrollment.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'This email address is already enrolled. Each email can only be used once.',
      });
    }

    // 3. Save to database
    const enrollment = new Enrollment({
      name: name.trim(),
      contactNumber: contactNumber.trim(),
      email: email.toLowerCase().trim(),
    });

    await enrollment.save();

    // 4. Send confirmation email (non-blocking — don't fail enrollment if email fails)
    let emailSent = false;
    try {
      await sendEnrollmentConfirmation({ name, email, contactNumber });
      emailSent = true;
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Enrollment successful! You have been registered for our programs.',
      emailSent,
      data: {
        id: enrollment._id,
        name: enrollment.name,
        email: enrollment.email,
        contactNumber: enrollment.contactNumber,
        createdAt: enrollment.createdAt,
      },
    });

  } catch (error) {
    console.error('Enrollment error:', error);

    // Handle Mongoose duplicate key error
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This email address is already enrolled.',
      });
    }

    return res.status(500).json({
      success: false,
      message: 'An internal server error occurred. Please try again later.',
    });
  }
});

// GET /api/enroll/health — simple health check
router.get('/health', (req, res) => {
  res.json({ success: true, message: 'Enrollment API is running' });
});

module.exports = router;
