import userModel from './../models/userModel.js';

// Add items to user cart
const addToCart = async (req, res) => {
    try {
        // Check if userId is provided in the request body
        if (!req.body.userId || !req.body.itemId) {
            return res.status(400).json({ success: false, message: 'UserId and ItemId are required' });
        }

        const userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Initialize cartData if it doesn't exist
        let cartData = userData.cartData || {};

        // Update item quantity in the cart
        cartData[req.body.itemId] = (cartData[req.body.itemId] || 0) + 1;

        // Update user's cart in the database
        await userModel.findByIdAndUpdate(req.body.userId, { cartData });
        res.status(200).json({ success: true, message: 'Added to cart', cartData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error adding to cart' });
    }
};

// Remove items from user cart
const removeFromCart = async (req, res) => {
    try {
        // Check if userId and itemId are provided
        if (!req.body.userId || !req.body.itemId) {
            return res.status(400).json({ success: false, message: 'UserId and ItemId are required' });
        }

        const userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        // Initialize cartData if it doesn't exist
        let cartData = userData.cartData || {};

        // Decrease item quantity or remove if it reaches 0
        if (cartData[req.body.itemId]) {
            cartData[req.body.itemId] -= 1;
            if (cartData[req.body.itemId] === 0) {
                delete cartData[req.body.itemId];
            }
        }

        // Update user's cart in the database
        await userModel.findByIdAndUpdate(req.body.userId, { cartData });
        res.status(200).json({ success: true, message: 'Removed from cart', cartData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error removing from cart' });
    }
};

// Fetch user cart data
const getCart = async (req, res) => {
    try {
        // Check if userId is provided
        if (!req.body.userId) {
            return res.status(400).json({ success: false, message: 'UserId is required' });
        }

        const userData = await userModel.findById(req.body.userId);
        if (!userData) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const cartData = userData.cartData || {}; // Ensure cartData exists
        res.status(200).json({ success: true, cartData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: 'Error fetching cart' });
    }
};

export { addToCart, removeFromCart, getCart };
