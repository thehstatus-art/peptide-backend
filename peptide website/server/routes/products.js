const express = require('express');
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Get all products (public)
router.get('/', getAllProducts);

// Get product by ID (public)
router.get('/:id', getProductById);

// Create product (admin only)
router.post('/', authMiddleware, adminMiddleware, createProduct);

// Update product (admin only)
router.put('/:id', authMiddleware, adminMiddleware, updateProduct);

// Delete product (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);

module.exports = router;