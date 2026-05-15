const express = require('express');
const orderController = require('../controllers/orderController');
const verifyToken = require('../middleware/auth');
const requireAdmin = require('../middleware/role');

const router = express.Router();

router.post('/', verifyToken, orderController.createOrder);

router.get('/my', verifyToken, orderController.getUserOrders);

router.get('/', verifyToken, requireAdmin, orderController.getAllOrders);

router.get('/:id', verifyToken, orderController.getOrderById);

router.put('/:id/status', verifyToken, requireAdmin, orderController.updateOrderStatus);

module.exports = router;
