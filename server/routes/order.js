const router = require('express').Router();
const Order = require('../models/Order');
const { verifyToken } = require('./verifyToken');

// GET USER ORDERS
router.get('/', verifyToken, async (req, res) => {
    try {
        // Find all orders that belong to the logged-in user
        const orders = await Order.find({ userId: req.user.id })
            .populate('products.gameId', 'name image') // Populate game details
            .sort({ createdAt: -1 }); // Show newest orders first
        
        res.status(200).json(orders);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;