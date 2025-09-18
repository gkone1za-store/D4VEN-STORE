const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
router.post('/register', async (req, res) => {
    // --- เพิ่มเข้ามา ---
    console.log('--- Register endpoint hit ---');
    console.log('Request body:', req.body);
    // ---

    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);
        
        console.log('Password hashed successfully.'); // Log step

        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
        });

        const user = await newUser.save();
        console.log('User saved successfully:', user); // Log step
        
        res.status(201).json(user);

    } catch (err) {
        // --- แก้ไขให้แสดง Error ชัดเจน ---
        console.error('!!! ERROR IN REGISTER ENDPOINT !!!');
        console.error(err);
        res.status(500).json(err);
        // ---
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    // --- เพิ่มเข้ามา ---
    console.log('--- Login endpoint hit ---');
    console.log('Request body:', req.body);
    // ---

    try {
        const user = await User.findOne({ email: req.body.email });
        if (!user) {
            console.log('Login failed: User not found with email:', req.body.email); // Log step
            return res.status(404).json("User not found");
        }
        console.log('User found:', user.email); // Log step

        const validPassword = await bcrypt.compare(req.body.password, user.password);
        if (!validPassword) {
            console.log('Login failed: Invalid password for user:', user.email); // Log step
            return res.status(400).json("Wrong password");
        }
        console.log('Password is valid.'); // Log step

        const accessToken = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '3d' }
        );

        const { password, ...others } = user._doc;
        console.log('Login successful, sending token.'); // Log step
        res.status(200).json({ ...others, accessToken });

    } catch (err) {
        // --- แก้ไขให้แสดง Error ชัดเจน ---
        console.error('!!! ERROR IN LOGIN ENDPOINT !!!');
        console.error(err);
        res.status(500).json(err);
        // ---
    }
});

module.exports = router;