// Import necessary modules and models
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const ErrorHandler = require('../utils/errorHandler');
const sendEmail = require('../utils/sendEmail');

// Create New Order
exports.newOrder = asyncErrorHandler(async (req, res, next) => {

    // Destructure request body
    const {
        shippingInfo,
        orderItems,
        paymentInfo,
        totalPrice,
    } = req.body;

    // Check if order already exists
    const orderExist = await Order.findOne({ paymentInfo });

    if (orderExist) {
        return next(new ErrorHandler("Order Already Placed", 400));
    }

    // Create a new order
    const order = await Order.create({
        shippingInfo,
        orderItems,
        paymentInfo,
        totalPrice,
        paidAt: Date.now(),
        user: req.user._id,
    });

    // Send order confirmation email
    await sendEmail({
        email: req.user.email,
        templateId: process.env.SENDGRID_ORDER_TEMPLATEID,
        data: {
            name: req.user.name,
            shippingInfo,
            orderItems,
            totalPrice,
            oid: order._id,
        }
    });

    // Send response
    res.status(201).json({
        success: true,
        order,
    });
});

// Get Single Order Details
exports.getSingleOrderDetails = asyncErrorHandler(async (req, res, next) => {

    // Find order by ID and populate user details
    const order = await Order.findById(req.params.id).populate("user", "name email");

    // If order not found, return error
    if (!order) {
        return next(new ErrorHandler("Order Not Found", 404));
    }

    // Send response
    res.status(200).json({
        success: true,
        order,
    });
});


// Get Logged In User Orders
exports.myOrders = asyncErrorHandler(async (req, res, next) => {

    // Find all orders for the logged in user
    const orders = await Order.find({ user: req.user._id });

    // If no orders found, return error
    if (!orders) {
        return next(new ErrorHandler("Order Not Found", 404));
    }

    // Send response
    res.status(200).json({
        success: true,
        orders,
    });
});


// Get All Orders ---ADMIN
exports.getAllOrders = asyncErrorHandler(async (req, res, next) => {

    // Find all orders
    const orders = await Order.find();

    // If no orders found, return error
    if (!orders) {
        return next(new ErrorHandler("Order Not Found", 404));
    }

    // Calculate total amount of all orders
    let totalAmount = 0;
    orders.forEach((order) => {
        totalAmount += order.totalPrice;
    });

    // Send response
    res.status(200).json({
        success: true,
        orders,
        totalAmount,
    });
});

// Update Order Status ---ADMIN
exports.updateOrder = asyncErrorHandler(async (req, res, next) => {

    // Find order by ID
    const order = await Order.findById(req.params.id);

    // If order not found, return error
    if (!order) {
        return next(new ErrorHandler("Order Not Found", 404));
    }

    // If order is already delivered, return error
    if (order.orderStatus === "Delivered") {
        return next(new ErrorHandler("Already Delivered", 400));
    }

    // If order status is shipped, update stock
    if (req.body.status === "Shipped") {
        order.shippedAt = Date.now();
        order.orderItems.forEach(async (i) => {
            await updateStock(i.product, i.quantity)
        });
    }

    // Update order status
    order.orderStatus = req.body.status;
    if (req.body.status === "Delivered") {
        order.deliveredAt = Date.now();
    }

    // Save the updated order
    await order.save({ validateBeforeSave: false });

    // Send response
    res.status(200).json({
        success: true
    });
});

// Helper function to update stock
async function updateStock(id, quantity) {
    const product = await Product.findById(id);
    product.stock -= quantity;
    await product.save({ validateBeforeSave: false });
}

// Delete Order ---ADMIN
exports.deleteOrder = asyncErrorHandler(async (req, res, next) => {

    // Find order by ID
    const order = await Order.findById(req.params.id);

    // If order not found, return error
    if (!order) {
        return next(new ErrorHandler("Order Not Found", 404));
    }

    // Remove the order
    await order.remove();

    // Send response
    res.status(200).json({
        success: true,
    });
});