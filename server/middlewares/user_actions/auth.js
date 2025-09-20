// Import necessary modules and models
const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');
const ErrorHandler = require('../../utils/errorHandler');
const asyncErrorHandler = require('../helpers/asyncErrorHandler');

// Middleware to check if user is authenticated
exports.isAuthenticatedUser = asyncErrorHandler(async (req, res, next) => {

    // Get token from cookies
    const { token } = req.cookies;

    // If no token, return error
    if (!token) {
        return next(new ErrorHandler("Please Login to Access", 401))
    }

    // Verify token and decode data
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    // Find user by decoded ID and attach to request object
    req.user = await User.findById(decodedData.id);
    next();
});

// Middleware to authorize user roles
exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {

        // If user role is not included in authorized roles, return error
        if (!roles.includes(req.user.role)) {
            return next(new ErrorHandler(`Role: ${req.user.role} is not allowed`, 403));
        }
        next();
    }
}