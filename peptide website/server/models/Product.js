const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  purity: {
    type: String,
    required: true,
    enum: ['98%', '99%', '99.5%', '99.9%'],
  },
  stock: {
    type: Number,
    default: 0,
  },
  image: {
    type: String,
    default: 'placeholder.jpg',
  },
  specifications: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', productSchema);
