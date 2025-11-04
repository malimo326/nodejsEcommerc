const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a product description']
  },
  price: {
    type: Number,
    required: [true, 'Please provide a product price'],
    min: 0
  },
  category: {
    type: String,
    required: [true, 'Please provide a product category'],
    enum: ['mens', 'womens', 'kids', 'accessories', 'shoes']
  },
  sizes: [{
    size: { type: String, required: true },
    quantity: { type: Number, default: 0, min: 0 }
  }],
  images: [{
    url: { type: String, required: true }
  }],
  brand: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: ''
  },
  material: {
    type: String,
    default: ''
  },
  featured: {
    type: Boolean,
    default: false
  },
  inStock: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for search functionality
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
