import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';

const authUser = async (req, res, next) => {
    const { token } = req.headers;
    if(!token) {
        return res.json({success: false, message: 'Not Authorized Login Again'});
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        const userVerify =  await userModel.findById(token_decode._id);

        if(!userVerify) {
            return res.json({success: false, message: 'No User Found'});
        }

        if(req.body.userId === token_decode._id) {
            next();
        }
        else {
            return res.json({success: false, message: 'Not Authorized Login Again'});
        }

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

export default authUser;