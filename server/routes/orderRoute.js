// Import necessary modules and controllers
const express = require('express');
const { newOrder, getSingleOrderDetails, myOrders, getAllOrders, updateOrder, deleteOrder } = require('../controllers/orderController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/user_actions/auth');

// Initialize router
const router = express.Router();

// Route to create a new order
router.route('/order/new').post(isAuthenticatedUser, newOrder);
// Route to get single order details
router.route('/order/:id').get(isAuthenticatedUser, getSingleOrderDetails);
// Route to get logged in user's orders
router.route('/orders/me').get(isAuthenticatedUser, myOrders);

// Route to get all orders (admin only)
router.route('/admin/orders').get(isAuthenticatedUser, authorizeRoles("admin"), getAllOrders);

// Route to update or delete an order (admin only)
router.route('/admin/order/:id')
    .put(isAuthenticatedUser, authorizeRoles("admin"), updateOrder)
    .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteOrder);

// Export the router
module.exports = router;