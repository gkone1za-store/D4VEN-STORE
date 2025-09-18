const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    products: [
        {
            gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game' },
            quantity: { type: Number, default: 1 },
        },
    ],
    amount: { type: Number, required: true },
    status: { type: String, default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);