// Import necessary modules and models
const User = require('../models/userModel');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const sendToken = require('../utils/sendToken');
const ErrorHandler = require('../utils/errorHandler');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');
const cloudinary = require('cloudinary');

// Register User
exports.registerUser = asyncErrorHandler(async (req, res, next) => {

    // Upload avatar to cloudinary
    const myCloud = await cloudinary.v2.uploader.upload(req.body.avatar, {
        folder: "avatars",
        width: 150,
        crop: "scale",
    });

    // Destructure request body
    const { name, email, gender, password } = req.body;

    // Create a new user
    const user = await User.create({
        name, 
        email,
        gender,
        password,
        avatar: {
            public_id: myCloud.public_id,
            url: myCloud.secure_url,
        },
    });

    // Send token to the user
    sendToken(user, 201, res);
});

// Login User
exports.loginUser = asyncErrorHandler(async (req, res, next) => {
    // Destructure request body
    const { email, password } = req.body;

    // Check if email and password are provided
    if(!email || !password) {
        return next(new ErrorHandler("Please Enter Email And Password", 400));
    }

    // Find user by email
    const user = await User.findOne({ email}).select("+password");

    // If user not found, return error
    if(!user) {
        return next(new ErrorHandler("Invalid Email or Password", 401));
    }

    // Compare password
    const isPasswordMatched = await user.comparePassword(password);

    // If password not matched, return error
    if(!isPasswordMatched) {
        return next(new ErrorHandler("Invalid Email or Password", 401));
    }

    // Send token to the user
    sendToken(user, 201, res);
});

// Logout User
exports.logoutUser = asyncErrorHandler(async (req, res, next) => {
    // Clear cookie
    res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });

    // Send success response
    res.status(200).json({
        success: true,
        message: "Logged Out",
    });
});

// Get User Details
exports.getUserDetails = asyncErrorHandler(async (req, res, next) => {
    
    // Find user by ID
    const user = await User.findById(req.user.id);

    // Send response with user details
    res.status(200).json({
        success: true,
        user,
    });
});

// Forgot Password
exports.forgotPassword = asyncErrorHandler(async (req, res, next) => {
    
    // Find user by email
    const user = await User.findOne({email: req.body.email});

    // If user not found, return error
    if(!user) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    // Get reset password token
    const resetToken = await user.getResetPasswordToken();

    // Save user with reset token
    await user.save({ validateBeforeSave: false });

    // Create reset password url
    // const resetPasswordUrl = `${req.protocol}://${req.get("host")}/password/reset/${resetToken}`;
    const resetPasswordUrl = `https://${req.get("host")}/password/reset/${resetToken}`;

    // const message = `Your password reset token is : \n\n ${resetPasswordUrl}`;

    try {
        // Send email with reset password url
        await sendEmail({
            email: user.email,
            templateId: process.env.SENDGRID_RESET_TEMPLATEID,
            data: {
                reset_url: resetPasswordUrl
            }
        });

        // Send success response
        res.status(200).json({
            success: true,
            message: `Email sent to ${user.email} successfully`,
        });

    } catch (error) {
        // If email sending fails, clear reset token and expire time
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save({ validateBeforeSave: false });
        return next(new ErrorHandler(error.message, 500))
    }
});

// Reset Password
exports.resetPassword = asyncErrorHandler(async (req, res, next) => {

    // create hash token
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

    // Find user by reset token and expire time
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() }
    });

    // If user not found, return error
    if(!user) {
        return next(new ErrorHandler("Invalid reset password token", 404));
    }

    // Set new password and clear reset token
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    // Save user with new password
    await user.save();
    // Send token to the user
    sendToken(user, 200, res);
});

// Update Password
exports.updatePassword = asyncErrorHandler(async (req, res, next) => {

    // Find user by ID
    const user = await User.findById(req.user.id).select("+password");

    // Compare old password
    const isPasswordMatched = await user.comparePassword(req.body.oldPassword);

    // If old password not matched, return error
    if(!isPasswordMatched) {
        return next(new ErrorHandler("Old Password is Invalid", 400));
    }

    // Set new password and save user
    user.password = req.body.newPassword;
    await user.save();
    // Send token to the user
    sendToken(user, 201, res);
});

// Update User Profile
exports.updateProfile = asyncErrorHandler(async (req, res, next) => {

    // Create new user data object
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
    }

    // If avatar is provided, upload it and delete old one
    if(req.body.avatar !== "") {
        const user = await User.findById(req.user.id);

        const imageId = user.avatar.public_id;

        await cloudinary.v2.uploader.destroy(imageId);

        const myCloud = await cloudinary.v2.uploader.upload(req.body.avatar, {
            folder: "avatars",
            width: 150,
            crop: "scale",
        });

        newUserData.avatar = {
            public_id: myCloud.public_id,
            url: myCloud.secure_url,
        }
    }

    // Update user profile
    await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true,
        useFindAndModify: true,
    });

    // Send success response
    res.status(200).json({
        success: true,
    });
});

// ADMIN DASHBOARD

// Get All Users --ADMIN
exports.getAllUsers = asyncErrorHandler(async (req, res, next) => {

    // Find all users
    const users = await User.find();

    // Send response with all users
    res.status(200).json({
        success: true,
        users,
    });
});

// Get Single User Details --ADMIN
exports.getSingleUser = asyncErrorHandler(async (req, res, next) => {

    // Find user by ID
    const user = await User.findById(req.params.id);

    // If user not found, return error
    if(!user) {
        return next(new ErrorHandler(`User doesn't exist with id: ${req.params.id}`, 404));
    }

    // Send response with user details
    res.status(200).json({
        success: true,
        user,
    });
});

// Update User Role --ADMIN
exports.updateUserRole = asyncErrorHandler(async (req, res, next) => {

    // Create new user data object
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        role: req.body.role,
    }

    // Update user role
    await User.findByIdAndUpdate(req.params.id, newUserData, {
        new: true,
        runValidators: true,
        useFindAndModify: false,
    });

    // Send success response
    res.status(200).json({
        success: true,
    });
});

// Delete Role --ADMIN
exports.deleteUser = asyncErrorHandler(async (req, res, next) => {

    // Find user by ID
    const user = await User.findById(req.params.id);

    // If user not found, return error
    if(!user) {
        return next(new ErrorHandler(`User doesn't exist with id: ${req.params.id}`, 404));
    }

    // Remove user
    await user.remove();

    // Send success response
    res.status(200).json({
        success: true
    });
});
