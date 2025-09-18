// In a new file like server/routes/payment.js
const router = require('express').Router();
const omise = require('omise')({
    'publicKey': process.env.OMISE_PUBLIC_KEY,
    'secretKey': process.env.OMISE_SECRET_KEY,
});
const Order = require('../models/Order');
const { verifyToken } = require('./verifyToken');

router.post('/charge', verifyToken, async (req, res) => {
    const { omiseToken, amount, cart } = req.body;

    try {
        // 1. ใช้ token เพื่อสร้าง charge กับ Omise
        const charge = await omise.charges.create({
            amount: amount * 100, // Omise ใช้หน่วยเป็นสตางค์
            currency: 'thb',
            card: omiseToken,
            description: `Order from user ${req.user.id}`,
        });

        // 2. ตรวจสอบว่าการตัดบัตรสำเร็จหรือไม่
        if (charge.status === 'successful') {
            // 3. ถ้าสำเร็จ ให้สร้าง Order ใหม่ในฐานข้อมูล
            const newOrder = new Order({
                userId: req.user.id,
                products: cart.map(item => ({ gameId: item._id, quantity: item.quantity })),
                amount: amount,
                status: 'successful',
            });
            await newOrder.save();

            // 4. (ทางเลือก) เคลียร์ตะกร้าสินค้าของ User
            // await User.findByIdAndUpdate(req.user.id, { $set: { cart: [] } });

            res.status(200).json({ message: 'Payment successful', order: newOrder });
        } else {
            res.status(400).json({ message: 'Payment failed' });
        }
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;