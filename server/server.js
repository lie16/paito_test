// Import the configured Express app from app.js.
const app = require('./app');
// Import the database connection function.
const connectDatabase = require('./config/database');
// Import the Cloudinary library for image and video management.
const cloudinary = require('cloudinary');

// Set the port for the server, using the environment variable or defaulting to 4001.
const PORT = process.env.PORT || 4001;

// Global Error Handler for Uncaught Exceptions.
// This event is triggered when a synchronous error occurs that is not caught by any try-catch block.
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    console.log('Shutting down the server due to Uncaught Exception');
    // It's crucial to exit the process because the application is in an unstable state.
    process.exit(1);
});

// The database connection function is currently commented out.
// To connect to the database, you would uncomment this line.
// connectDatabase();

// Configure the Cloudinary library with credentials from environment variables.
// This allows the application to upload files to your Cloudinary account.
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Start the server and make it listen for incoming HTTP requests on the specified PORT.
const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Global Error Handler for Unhandled Promise Rejections.
// This event is triggered when an asynchronous operation (a Promise) fails and has no .catch() error handler.
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    console.log('Shutting down the server due to Unhandled Promise Rejection');
    // Gracefully close the server (stop accepting new requests) before exiting.
    server.close(() => {
        process.exit(1);
    });
});