const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
    gameId: { type: mongoose.Schema.Types.ObjectId, ref: 'Game', required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 }
});

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cart: [CartItemSchema] // เพิ่ม Field นี้เข้ามา
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);