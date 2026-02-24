const express = require('express');
const { authMiddleware } = require('../middleware/auth');
const {
  getUserOrders,
  getOrderById,
  createPaymentIntent,
  confirmPayment,
} = require('../controllers/orderController');

const router = express.Router();

/*
IMPORTANT:
Specific routes MUST come before :id routes
*/

// Create payment intent
router.post('/payment-intent', authMiddleware, createPaymentIntent);

// Confirm payment
router.post('/confirm-payment', authMiddleware, confirmPayment);

// Get user orders
router.get('/', authMiddleware, getUserOrders);

// Get order by ID
router.get('/:id', authMiddleware, getOrderById);

module.exports = router;