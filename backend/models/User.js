const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true
    },
    measurements: {
        height: { type: Number },
        chest: { type: Number },
        waist: { type: Number },
        hips: { type: Number }
    },
    selfieUrl: {
        type: String
    },
    credits: {
        type: Number,
        default: 2 // Starting Balance: 2 free attempts
    },
    avatars: [{
        outfit: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Item'
        }],
        imageUrl: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }]
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);