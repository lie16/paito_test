// Import necessary modules and controllers
const express = require('express');
const { getAllProducts, getProductDetails, updateProduct, deleteProduct, getProductReviews, deleteReview, createProductReview, createProduct, getAdminProducts, getProducts } = require('../controllers/productController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/user_actions/auth');
const { validateProduct } = require("../middlewares/validator")

// Initialize router
const router = express.Router();

// Route to get all products
router.route('/products').get(getAllProducts);
// Route to get all products for sliders
router.route('/products/all').get(getProducts);

// Route to get all products (admin only)
router.route('/admin/products').get(isAuthenticatedUser, authorizeRoles("admin"), getAdminProducts, validateProduct);
// Route to create a new product (admin only)
router.route('/admin/product/new').post(isAuthenticatedUser, authorizeRoles("admin"), createProduct, validateProduct);

// Route to update or delete a product (admin only)
router.route('/admin/product/:id')
    .put(isAuthenticatedUser, authorizeRoles("admin"), updateProduct)
    .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteProduct);

// Route to get product details
router.route('/product/:id').get(getProductDetails);

// Route to create or update a product review
router.route('/review').put(isAuthenticatedUser, createProductReview);

// Route to get or delete product reviews (admin only)
router.route('/admin/reviews')
    .get(getProductReviews)
    .delete(isAuthenticatedUser, deleteReview);

// Export the router
module.exports = router;