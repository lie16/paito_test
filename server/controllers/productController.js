// Import necessary modules and models
const Product = require('../models/productModel');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const SearchFeatures = require('../utils/searchFeatures');
const ErrorHandler = require('../utils/errorHandler');
const cloudinary = require('cloudinary');

// Get All Products
exports.getAllProducts = asyncErrorHandler(async (req, res, next) => {

    // Set the number of results per page
    const resultPerPage = 12;
    // Get the total number of products
    const productsCount = await Product.countDocuments();
    // console.log(req.query);

    // Initialize search features with query and query string
    const searchFeature = new SearchFeatures(Product.find(), req.query)
        .search()
        .filter();

    // Get the products after applying search and filter
    let products = await searchFeature.query;
    // Get the number of filtered products
    let filteredProductsCount = products.length;

    // Apply pagination
    searchFeature.pagination(resultPerPage);

    // Get the final products after pagination
    products = await searchFeature.query.clone();

    // Send response with products and counts
    res.status(200).json({
        success: true,
        products,
        productsCount,
        resultPerPage,
        filteredProductsCount,
    });
});

// Get All Products ---Product Sliders
exports.getProducts = asyncErrorHandler(async (req, res, next) => {
    // Find all products
    const products = await Product.find();

    // Send response with all products
    res.status(200).json({
        success: true,
        products,
    });
});

// Get Product Details
exports.getProductDetails = asyncErrorHandler(async (req, res, next) => {

    // Find product by ID
    const product = await Product.findById(req.params.id);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // Send response with product details
    res.status(200).json({
        success: true,
        product,
    });
});

// Get All Products ---ADMIN
exports.getAdminProducts = asyncErrorHandler(async (req, res, next) => {
    // Find all products
    const products = await Product.find();

    // Send response with all products
    res.status(200).json({
        success: true,
        products,
    });
});

// Create Product ---ADMIN
exports.createProduct = asyncErrorHandler(async (req, res, next) => {

    // Handle multiple images
    let images = [];
    if (typeof req.body.images === "string") {
        images.push(req.body.images);
    } else {
        images = req.body.images;
    }

    // Upload images to cloudinary
    const imagesLink = [];

    for (let i = 0; i < images.length; i++) {
        const result = await cloudinary.v2.uploader.upload(images[i], {
            folder: "products",
        });

        imagesLink.push({
            public_id: result.public_id,
            url: result.secure_url,
        });
    }

    // Upload brand logo to cloudinary
    const result = await cloudinary.v2.uploader.upload(req.body.logo, {
        folder: "brands",
    });
    const brandLogo = {
        public_id: result.public_id,
        url: result.secure_url,
    };

    // Set brand and images in request body
    req.body.brand = {
        name: req.body.brandname,
        logo: brandLogo
    }
    req.body.images = imagesLink;
    req.body.user = req.user.id;

    // Parse specifications from string to JSON
    let specs = [];
    req.body.specifications.forEach((s) => {
        specs.push(JSON.parse(s))
    });
    req.body.specifications = specs;

    // Create new product
    const product = await Product.create(req.body);

    // Send response with created product
    res.status(201).json({
        success: true,
        product
    });
});

// Update Product ---ADMIN
exports.updateProduct = asyncErrorHandler(async (req, res, next) => {

    // Find product by ID
    let product = await Product.findById(req.params.id);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // If new images are provided, upload them and delete old ones
    if (req.body.images !== undefined) {
        let images = [];
        if (typeof req.body.images === "string") {
            images.push(req.body.images);
        } else {
            images = req.body.images;
        }
        for (let i = 0; i < product.images.length; i++) {
            await cloudinary.v2.uploader.destroy(product.images[i].public_id);
        }

        const imagesLink = [];

        for (let i = 0; i < images.length; i++) {
            const result = await cloudinary.v2.uploader.upload(images[i], {
                folder: "products",
            });

            imagesLink.push({
                public_id: result.public_id,
                url: result.secure_url,
            });
        }
        req.body.images = imagesLink;
    }

    // If new logo is provided, upload it and delete old one
    if (req.body.logo.length > 0) {
        await cloudinary.v2.uploader.destroy(product.brand.logo.public_id);
        const result = await cloudinary.v2.uploader.upload(req.body.logo, {
            folder: "brands",
        });
        const brandLogo = {
            public_id: result.public_id,
            url: result.secure_url,
        };

        req.body.brand = {
            name: req.body.brandname,
            logo: brandLogo
        }
    }

    // Parse specifications from string to JSON
    let specs = [];
    req.body.specifications.forEach((s) => {
        specs.push(JSON.parse(s))
    });
    req.body.specifications = specs;
    req.body.user = req.user.id;

    // Update product
    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
        useFindAndModify: false,
    });

    // Send response with updated product
    res.status(201).json({
        success: true,
        product
    });
});

// Delete Product ---ADMIN
exports.deleteProduct = asyncErrorHandler(async (req, res, next) => {

    // Find product by ID
    const product = await Product.findById(req.params.id);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // Delete images from cloudinary
    for (let i = 0; i < product.images.length; i++) {
        await cloudinary.v2.uploader.destroy(product.images[i].public_id);
    }

    // Remove product from database
    await product.remove();

    // Send success response
    res.status(201).json({
        success: true
    });
});

// Create OR Update Reviews
exports.createProductReview = asyncErrorHandler(async (req, res, next) => {

    // Destructure request body
    const { rating, comment, productId } = req.body;

    // Create review object
    const review = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
    }

    // Find product by ID
    const product = await Product.findById(productId);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // Check if user has already reviewed the product
    const isReviewed = product.reviews.find(review => review.user.toString() === req.user._id.toString());

    // If reviewed, update the review. Otherwise, add a new review
    if (isReviewed) {

        product.reviews.forEach((rev) => { 
            if (rev.user.toString() === req.user._id.toString())
                (rev.rating = rating, rev.comment = comment);
        });
    } else {
        product.reviews.push(review);
        product.numOfReviews = product.reviews.length;
    }

    // Calculate average rating
    let avg = 0;

    product.reviews.forEach((rev) => {
        avg += rev.rating;
    });

    product.ratings = avg / product.reviews.length;

    // Save the updated product
    await product.save({ validateBeforeSave: false });

    // Send success response
    res.status(200).json({
        success: true
    });
});

// Get All Reviews of Product
exports.getProductReviews = asyncErrorHandler(async (req, res, next) => {

    // Find product by ID
    const product = await Product.findById(req.query.id);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // Send response with product reviews
    res.status(200).json({
        success: true,
        reviews: product.reviews
    });
});

// Delete Reveiws
exports.deleteReview = asyncErrorHandler(async (req, res, next) => {

    // Find product by ID
    const product = await Product.findById(req.query.productId);

    // If product not found, return error
    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    // Filter out the review to be deleted
    const reviews = product.reviews.filter((rev) => rev._id.toString() !== req.query.id.toString());

    // Calculate new average rating
    let avg = 0;

    reviews.forEach((rev) => {
        avg += rev.rating;
    });

    let ratings = 0;

    if (reviews.length === 0) {
        ratings = 0;
    } else {
        ratings = avg / reviews.length;
    }

    // Get the new number of reviews
    const numOfReviews = reviews.length;

    // Update the product with new reviews, ratings, and number of reviews
    await Product.findByIdAndUpdate(req.query.productId, {
        reviews,
        ratings: Number(ratings),
        numOfReviews,
    }, {
        new: true,
        runValidators: true,
        useFindAndModify: false,
    });

    // Send success response
    res.status(200).json({
        success: true,
    });
});