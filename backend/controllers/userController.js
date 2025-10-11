import userModel from '../models/userModel.js';
import validator from 'validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await userModel.findOne({ email });
        if(existingUser) {
            return res.json({success: false, message: "User already exists"});
        }

        if(!validator.isEmail(email)) {
            return res.json({success: false, message: "Please enter a valid email"});
        }
        if(password.length < 4) {
            return res.json({success: false, message: "Please enter a strong password"});
        }
        
        const hashPassword = await bcrypt.hash(password, 10);
        if(!hashPassword) {
            return res.json({success: false, message: "Error hashing password"});
        }

        const newUser = new userModel({
            name,
            email, 
            password: hashPassword
        });

        await newUser.save();

        const token = jwt.sign({email, _id: newUser._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRATION});
        if(!token) {
            return res.json({success: false, message: "Error creating user token"});
        }
        delete newUser._doc.password;

        return res.json({
            success: true, 
            token, newUser,
            message: "User successfully created"
        });

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});   
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!validator.isEmail(email)) {
            return res.json({success: false, message: "Please enter a valid email"});
        }
        if(password.length < 4) {
            return res.json({success: false, message: "Please enter a strong password"});
        }
        
        const user = await userModel.findOne({email}).select('+password');
        if(!user) {
            return res.json({success: false, message: "User doesn't exists"});
        }

        const passwordIsMatched = await bcrypt.compare(password, user.password);
        if(passwordIsMatched) {
            const token = jwt.sign({email, _id: user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRATION});
            if(!token) {
                return res.json({success: false, message: "Error creating user token"});
            }
            delete user._doc.password;
            return res.json({success: true, user, token, message: "User logged in successfully"});
        }
        else {
            return res.json({success: false, message: "Invalid credentials"});
        }

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const updateUser = async (req, res) => {
    try {
        const { userId, name, email, password } = req.body;

        if(!validator.isEmail(email)) {
            return res.json({success: false, message: "Please enter a valid email"});
        }
        if(password.length < 4) {
            return res.json({success: false, message: "Please enter a strong password"});
        }
        
        const hashPassword = await bcrypt.hash(password, 10);
        if(!hashPassword) {
            return res.json({success: false, message: "Error hashing password"});
        }

        const user = await userModel.findByIdAndUpdate(userId, {
            name,
            email,
            password: hashPassword
        }, {new: true});

        if(!user) {
            return res.json({success: false, message: "Error updating user"});
        }

        const token = jwt.sign({email, _id: user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRATION});
        if(!token) {
            return res.json({success: false, message: "Error creating user token"});
        }
        delete user._doc.password;

        return res.json({
            success: true, 
            token, user,
            message: "User successfully updated"
        });

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});   
    }
}

const deleteUser = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await userModel.findOneAndDelete(userId);
        if(!user) {
            return res.json({success: false, message: "Error deleting user"});
        }
        return res.json({success: true, message: "User successfully deleted"});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRATION});
            return res.json({success: true, token})
        }
        else {
            return res.json({success: false, message: "Invalid credentials"});
        }
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

export {
    registerUser,
    loginUser,
    updateUser,
    deleteUser,
    adminLogin
}