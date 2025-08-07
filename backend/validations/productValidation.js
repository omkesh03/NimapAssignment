const { body } = require('express-validator');

exports.productRules = [
  body('ProductName').notEmpty().withMessage('ProductName is required'),
  body('CategoryId').isInt().withMessage('CategoryId must be an integer')
];
