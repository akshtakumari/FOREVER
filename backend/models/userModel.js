import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false,
        islength: [4, 'Password must be at least 4 characters long']   
    },
    cartData: {
        type: Object,
        default: {}
    }
}, {minimize: false});

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel;