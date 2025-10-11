import express from 'express';
const userRouter = express.Router();
import { loginUser, registerUser, adminLogin, updateUser, deleteUser } from '../controllers/userController.js';
import userAuth from '../middlewares/userAuth.js';

userRouter.post('/register', registerUser);

userRouter.post('/login', loginUser);

userRouter.post('/update', userAuth, updateUser);

userRouter.post('/delete', userAuth, deleteUser);

userRouter.post('/admin', adminLogin);

export default userRouter;