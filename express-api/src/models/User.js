import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    // ... (Keep all your existing fields: firstName, lastName, email, etc.) ...

    firstName: {
        type: String,
        required: [true, 'Please provide your first name.'],
        trim: true,
    },
    lastName: {
        type: String,
        required: [true, 'Please provide your last name.'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Please provide an email address.'],
        unique: true,
        lowercase: true, 
        trim: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            'Please enter a valid email address.'
        ]
    },
    password: {
        type: String,
        required: [true, 'Please provide a password.'],
        minlength: [8, 'Password must be at least 8 characters long.'],
        select: false,
    },
    
    // --- NEW FIELD HERE ---
    profileImage: {
        type: String,
        default: "" // Stores Base64 string or URL
    },
    // ----------------------

    phoneNumber: {
        type: String,
        trim: true,
        default: ""
    },
    address: {
        type: String,
        trim: true,
        default: ""
    },
    role: {
        type: String,
        enum: ['user', 'admin', 'merchant'], 
        default: 'user',
    },
    shippingAddress: {
        street: { type: String, trim: true },
        city: { type: String, trim: true },
        postalCode: { type: String, trim: true },
        country: { type: String, trim: true },
    },
    wishlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product' 
    }],

}, {
    timestamps: true 
});

userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;