const Cart = require("../../models/Cart")
const Review = require("../../models/Review")
const Order = require("../../models/Order")
const Whislist = require("../../models/WishList")

// This module exports an asynchronous function that checks various user-product relationships.
module.exports = async(product,user,type) =>{
    let hasOnCart = null
    let hasBought = null
    let hasOnWishlist = null
    let hasReviewed = null
    // If a user is provided
    if (user) {
        // Check if the product is in the user's cart, unless the type is 'carts'
        if (type !=='carts') {
            //has on cart?
            hasOnCart = await Cart.findOne({ user: user._id, product: product._id, isDeleted: null })
            if (!hasOnCart) hasOnCart = false
        }

        // Check if the product is in the user's wishlist, unless the type is 'wishlists'
        if (type !=='wishlists') {
            // has on wishlist?
            hasOnWishlist = await Whislist.findOne({ user: user._id, product: product._id, isDeleted: null })
            if (!hasOnWishlist) hasOnWishlist = false
        }

        // If the type is 'product', check if the user has bought or reviewed the product
        if (type==='product') {
            //has bought?
            hasBought = await Order.findOne({ user: user, $or: [{ 'status.currentStatus': 'complete' }, { 'status.currentStatus': 'tobereturned', 'status.currentStatus': 'return' }] })
            hasBought ? hasBought = true : hasBought = false
            
            //has reviewed?
            hasReviewed = await Review.findOne({ user: user, product: product._id }).select('comment star user')
            if (!hasReviewed) hasReviewed = false
        }
    }
    
    // Return an object containing the user's relationship status with the product
    return {hasBought,hasOnCart,hasOnWishlist,hasReviewed}
}