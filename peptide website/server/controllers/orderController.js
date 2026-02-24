const Order = require('../models/Order');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Get user orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order || order.userId.toString() !== req.user.id) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create payment intent
exports.createPaymentIntent = async (req, res) => {
  try {
    const { amount, items, shippingAddress } = req.body;

    if (!amount || !items || !shippingAddress) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const order = new Order({
      userId: req.user.id,
      items,
      totalAmount: amount,
      shippingAddress,
      status: 'pending',
    });

    await order.save();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      metadata: {
        orderId: order._id.toString(),
        userId: req.user.id,
      },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      orderId: order._id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Confirm payment
exports.confirmPayment = async (req, res) => {
  try {
    const { orderId, stripePaymentId } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status: 'paid', stripePaymentId },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};