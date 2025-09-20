// Create and send token and save in the cookie.
const sendToken = (user, statusCode, res) => {
    // Get JWT token from user model
    const token = user.getJWTToken();

    // Options for cookie
    const options = {
        expires: new Date(
            Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
        ),
        httpOnly: true
    }

    // Send response with token and user data, and set cookie
    res.status(statusCode).cookie('token', token, options).json({
        success: true,
        user,
        token,
    });
}

// Export the sendToken function
module.exports = sendToken;