const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { auth, adminAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', auth, adminAuth, upload.array('images', 5), createProduct);
router.put('/:id', auth, adminAuth, upload.array('images', 5), updateProduct);
router.delete('/:id', auth, adminAuth, deleteProduct);

module.exports = router;
