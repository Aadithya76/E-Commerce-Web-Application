const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const verifyToken = require('../middleware/auth');
const requireAdmin = require('../middleware/role');

const router = express.Router();

router.get('/', productController.getAllProducts);

router.get('/:id', productController.getProductById);

router.post(
  '/',
  verifyToken,
  requireAdmin,
  [
    body('name').notEmpty().withMessage('Product name is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
    body('category').isIn(['Electronics', 'Clothing', 'Books']).withMessage('Valid category is required'),
    body('image').notEmpty().withMessage('Image URL is required'),
    body('stock').isInt({ min: 0 }).withMessage('Valid stock quantity is required'),
  ],
  productController.createProduct
);

router.put('/:id', verifyToken, requireAdmin, productController.updateProduct);

router.delete('/:id', verifyToken, requireAdmin, productController.deleteProduct);

module.exports = router;
