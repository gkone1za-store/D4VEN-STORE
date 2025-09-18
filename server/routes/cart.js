const router = require('express').Router();
const User = require('../models/User');
const { verifyToken } = require('./verifyToken');

// GET USER'S CART
router.get('/', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('cart.gameId');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user.cart);
    } catch (err) {
        console.error("Error fetching cart:", err);
        res.status(500).json({ message: "Error fetching user cart." });
    }
});

// ADD TO CART
router.post('/add', verifyToken, async (req, res) => {
    try {
        const { gameId, quantity = 1 } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const itemIndex = user.cart.findIndex(item => item.gameId.toString() === gameId);

        if (itemIndex > -1) {
            user.cart[itemIndex].quantity += quantity;
        } else {
            user.cart.push({ gameId, quantity });
        }
        
        await user.save();
        const populatedUser = await user.populate('cart.gameId');
        res.status(200).json(populatedUser.cart);

    } catch (err) {
        console.error("Error adding to cart:", err);
        res.status(500).json({ message: "Error adding item to cart." });
    }
});

// REMOVE FROM CART
router.delete('/remove/:gameId', verifyToken, async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.user.id, 
            { $pull: { cart: { gameId: req.params.gameId } } },
            { new: true }
        ).populate('cart.gameId');
        
        res.status(200).json(updatedUser.cart);
    } catch (err) {
        console.error("Error removing from cart:", err);
        res.status(500).json({ message: "Error removing item from cart." });
    }
});

// CLEAR CART
router.delete('/clear', verifyToken, async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.user.id, 
            { $set: { cart: [] } },
            { new: true }
        ).populate('cart.gameId');
        
        res.status(200).json(updatedUser.cart);
    } catch (err) {
        console.error("Error clearing cart:", err);
        res.status(500).json({ message: "Error clearing cart." });
    }
});

module.exports = router;