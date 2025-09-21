// Import necessary modules
const express = require('express'); // The main framework for building the web server.
const cors = require('cors'); // Import the cors middleware.
const path = require('path'); // A Node.js module for working with file and directory paths.
const bodyParser = require('body-parser'); // Middleware to parse incoming request bodies.
const cookieParser = require('cookie-parser'); // Middleware to parse cookies attached to the client request.
const fileUpload = require('express-fileupload'); // Middleware to handle file uploads.

// Initialize express app
const app = express(); // Creates an instance of the Express application.

// config
// Load environment variables from config.env file if not in production.
// This is used to keep sensitive data like database credentials or API keys out of the source code.
if (process.env.NODE_ENV !== 'production') {
    // The dotenv library loads variables from a .env file into process.env.
    require('dotenv').config({ path: 'backend/config/config.env' });
}

// Middlewares
// These are functions that have access to the request (req) and response (res) objects.

// Parse incoming request bodies with JSON payloads.
app.use(express.json());
// Parse cookies from the HTTP request and make them available in req.cookies.
app.use(cookieParser());
// CORS options to allow requests from your React app's domain.
const corsOptions = {
    origin: ['http://localhost:3000'], // Replace with your frontend's actual origin
    // credentials: true, // Allow cookies to be sent with requests
    optionsSuccessStatus: 200 // Some legacy browsers (IE11, various SmartTVs) choke on 204
};

// Parse URL-encoded bodies (e.g., from HTML forms). The `extended: true` allows for rich objects and arrays to be encoded.
app.use(bodyParser.urlencoded({ extended: true }));
// Enable the application to accept and process file uploads.
app.use(fileUpload());
app.use(cors(corsOptions));

// Import routes
// These files define the API endpoints for different parts of the application.
const user = require('./routes/userRoute'); // Routes for user authentication and management (e.g., login, register).
const product = require('./routes/productRoute'); // Routes for products (e.g., create, get, update properties).
const order = require('./routes/orderRoute'); // Routes for handling orders or transactions.
const payment = require('./routes/paymentRoute'); // Routes for processing payments.
const notes = require('./routes/notesRoute');

// Mount routes
// This tells the app to use the imported route handlers for any request that starts with '/api/v1'.
app.use('/api/v1', user);
app.use('/api/v1', product);
app.use('/api/v1', order);
app.use('/api/v1', payment);
app.use('/api/v1', notes);

// deployment
// This section handles serving the frontend (React app) in a production environment.

// Resolve the current directory to an absolute path.
__dirname = path.resolve();

// Check if the current environment is 'production'.
if (process.env.NODE_ENV === 'production') {
    // Serve static files (like CSS, JS, images) from the React app's 'build' folder.
    app.use(express.static(path.join(__dirname, '/frontend/build')))

    // This is a catch-all route. For any GET request that doesn't match an API route above...
    app.get('*', (req, res) => {
        // ...send the main index.html file from the frontend build.
        // This allows React Router to handle client-side routing.
        res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'))
    });
} else {
    // In development, if someone visits the root URL, send a simple message.
    app.get('/', (req, res) => {
        res.send('Server is Running! 🚀');
    });
}

// error middleware
// This is a placeholder for a custom error handling middleware, which is currently commented out.
// It would catch and process any errors that occur in the route handlers.
// app.use(errorMiddleware);

// Export the configured app object so it can be used by server.js.
module.exports = app;