const { body } = require('express-validator');

exports.categoryRules = [
  body('CategoryName').notEmpty().withMessage('CategoryName is required')
];
