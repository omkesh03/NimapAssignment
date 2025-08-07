const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

exports.productRules = [
  body('ProductName').notEmpty().withMessage('ProductName is required'),
  body('CategoryId').isInt().withMessage('CategoryId must be an integer')
];

router.get('/products', (req, res) => {
  // Replace with your DB logic
  res.json({ products: [{ id: 1, name: 'Sample Product' }], total: 1 });
});

module.exports = router;