const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route   POST api/avatars/generate
// @desc    Generate 3D avatar
// @access  Private
router.post('/generate', auth, async (req, res) => {
    const { outfitItemIds } = req.body; // array of item object IDs

    try {
        let user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Check if user has measurements and selfie
        if (!user.measurements || !user.measurements.height || !user.measurements.chest || !user.measurements.waist || !user.measurements.hips) {
            return res.status(400).json({ message: 'Measurements are required to generate 3D avatar' });
        }
        if (!user.selfieUrl) {
            return res.status(400).json({ message: 'Selfie is required to generate 3D avatar' });
        }

        // Check credits
        if (user.credits < 1) {
            return res.status(402).json({ message: 'Insufficient credits. Please top up.' });
        }

        // Deduct 1 credit
        user.credits -= 1;

        // Mock 3D Avatar Generation
        const generatedAvatar = {
            outfit: outfitItemIds || [],
            imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZJvbFmmJ3_6qF-MbF6hOVH9cYLBFBZqFdw9MXbjDzJgFo6afFEXymnyqtkBrfdfBxJeoxZmbxsUkupnL0Nb8aotFw8oXic_GnkBopYOEDriHVSaHbqrrMvyO__ZIxP2UYD280NM6nlbWCMNec3aE7FqwOVr06Zx086szXNraxwZNVd52H5dxII-YA15QtyMUuXufNOMQ0lRnX63bXHXTv5C4FnVGWa3RBgLDrJsuhkNH8CsDZ1qu8I96RAJpoeMHkEg7OEucGwm6a' // Using the full-length 3D avatar image from design
        };

        user.avatars.push(generatedAvatar);
        await user.save();

        res.json({ message: 'Avatar generated successfully', creditsRemaining: user.credits, avatar: generatedAvatar });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;