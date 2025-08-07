const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// Get all categories
router.get('/', categoryController.getAll);

// Create category
router.post('/', categoryController.create);

// Update category
router.put('/:id', categoryController.update);

// Delete category
router.delete('/:id', categoryController.delete);

module.exports = router;