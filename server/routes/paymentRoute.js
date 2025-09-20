// Import necessary modules and controllers
const express = require('express');
const { processPayment, paytmResponse, getPaymentStatus } = require('../controllers/paymentController');
const { isAuthenticatedUser } = require('../middlewares/user_actions/auth');

// Initialize router
const router = express.Router();

// Route to process a payment
router.route('/payment/process').post(processPayment);

// Route for Paytm callback
router.route('/callback').post(paytmResponse);

// Route to get payment status
router.route('/payment/status/:id').get(isAuthenticatedUser, getPaymentStatus);

// Export the router
module.exports = router;