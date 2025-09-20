const Review = require("../../models/Review")

// This module exports an asynchronous function that calculates and returns rating information for a product.
module.exports = async (product,newStar) => {
    // const product = req.product
    // if (!product.isVerified && product.isDeleted) {
    //     return res.status(404).json({ error: 'Product not found' })
    // }
    // Find all reviews for the given product and select only the 'star' field
    let stars = await Review.find({ product: product._id }).select('star');
    let fiveStars = 0, fourStars = 0, threeStars = 0, twoStars = 0, oneStars = 0;
    // Count the number of reviews for each star rating
    stars.forEach(s => {
        if (s.star === 5) fiveStars += 1
        if (s.star === 4) fourStars += 1
        if (s.star === 3) threeStars += 1
        if (s.star === 2) twoStars += 1
        if (s.star === 1) oneStars += 1
    })
    // This condition is executed during postReview and editReview, adding the new star to the counts
    if (newStar === 5) fiveStars += 1
    if (newStar === 4) fourStars += 1
    if (newStar === 3) threeStars += 1
    if (newStar === 2) twoStars += 1
    if (newStar === 1) oneStars += 1

    // Calculate total number of rating users
    let totalRatingUsers = (fiveStars + fourStars + threeStars + twoStars + oneStars)
    // Calculate the average star rating
    let averageStar = (5 * fiveStars + 4 * fourStars + 3 * threeStars + 2 * twoStars + oneStars) / totalRatingUsers

    // Return an object containing the star counts, average star, and total rating users
    return stars = {
        fiveStars,
        fourStars,
        threeStars,
        twoStars,
        oneStars,
        averageStar,
        totalRatingUsers
    }
}