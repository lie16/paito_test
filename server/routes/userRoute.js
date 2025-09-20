// Import necessary modules and controllers
const express = require('express');
const { registerUser, loginUser, logoutUser, getUserDetails, forgotPassword, resetPassword, updatePassword, updateProfile, getAllUsers, getSingleUser, updateUserRole, deleteUser } = require('../controllers/userController');
const { isAuthenticatedUser, authorizeRoles } = require('../middlewares/user_actions/auth');

// Initialize router
const router = express.Router();

// Route to register a new user
router.route('/register').post(registerUser);
// Route to login a user
router.route('/login').post(loginUser);
// Route to logout a user
router.route('/logout').get(logoutUser);

// Route to get user details
router.route('/me').get(isAuthenticatedUser, getUserDetails);

// Route to request a password reset
router.route('/password/forgot').post(forgotPassword);
// Route to reset a password
router.route('/password/reset/:token').put(resetPassword);

// Route to update a user's password
router.route('/password/update').put(isAuthenticatedUser, updatePassword);

// Route to update a user's profile
router.route('/me/update').put(isAuthenticatedUser, updateProfile);

// Route to get all users (admin only)
router.route("/admin/users").get(isAuthenticatedUser, authorizeRoles("admin"), getAllUsers);

// Route to get, update, or delete a single user (admin only)
router.route("/admin/user/:id")
    .get(isAuthenticatedUser, authorizeRoles("admin"), getSingleUser)
    .put(isAuthenticatedUser, authorizeRoles("admin"), updateUserRole)
    .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteUser);

// Export the router
module.exports = router;