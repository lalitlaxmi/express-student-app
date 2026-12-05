const { body } = require('express-validator');

exports.studentRules = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ min: 3, max: 50 }).withMessage('Name must be 3-50 characters')
    .matches(/^[A-Za-z ]+$/).withMessage('Name may contain only letters and spaces'),
  body('email').trim().isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('age').isInt({ min: 16, max: 60 }).withMessage('Age must be between 16 and 60'),
  body('course').isIn(['Computer Science', 'Information Technology', 'Electronics', 'Mechanical'])
    .withMessage('Select a valid course'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/\d/).withMessage('Password must contain a number'),
  body('confirmPassword').custom((v, { req }) => v === req.body.password)
    .withMessage('Passwords do not match')
];
