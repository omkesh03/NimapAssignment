const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Get all products
router.get('/', productController.getAll);

// Create product
router.post('/', productController.create);

// Update product
router.put('/:id', productController.update);

// Delete product
router.delete('/:id', productController.delete);

// Paginated Product List with CategoryName
router.get('/paginated', productController.getPaginated);

module.exports = router;
