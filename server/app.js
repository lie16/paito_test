// Import necessary modules
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');

// Initialize express app
const app = express();

// config
// Load environment variables from config.env file if not in production
if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config({ path: 'backend/config/config.env' });
}

// Middlewares
// Parse JSON bodies
app.use(express.json());
// Parse cookies
app.use(cookieParser());
// Parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));
// Enable file uploads
app.use(fileUpload());

// Import routes
const user = require('./routes/userRoute');
const product = require('./routes/productRoute');
const order = require('./routes/orderRoute');
const payment = require('./routes/paymentRoute');

// Mount routes
app.use('/api/v1', user);
app.use('/api/v1', product);
app.use('/api/v1', order);
app.use('/api/v1', payment);

// deployment
// Resolve current directory
__dirname = path.resolve();
// Serve static files from the frontend build directory in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/build')))

    // For any other route, serve the index.html file
    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'))
    });
} else {
    // In development, send a simple message for the root route
    app.get('/', (req, res) => {
        res.send('Server is Running! 🚀');
    });
}

// error middleware
// app.use(errorMiddleware);

// Export the app
module.exports = app;















const errorPayment = require('./controllers/paymentController');