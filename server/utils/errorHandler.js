// Error handler class
class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode

        // Capture stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}

// Export the error handler
module.exports = ErrorHandler;