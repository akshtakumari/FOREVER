import express from 'express';
const orderRouter = express.Router();
import { allOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrders, verifyRazorPay, verifyStripe, deleteUnpaidOrder } from '../controllers/orderController.js';
import { adminAuth } from '../middlewares/adminAuth.js';
import userAuth from '../middlewares/userAuth.js';

orderRouter.post('/list', adminAuth, allOrders);

orderRouter.post('/status', adminAuth, updateStatus);

orderRouter.post('/place-order', userAuth, placeOrder);

orderRouter.post('/place-order-stripe', userAuth, placeOrderStripe);

orderRouter.post('/verify-stripe', userAuth, verifyStripe);

orderRouter.post('/place-order-razorpay', userAuth, placeOrderRazorpay);

orderRouter.post("/delete-order", deleteUnpaidOrder);

orderRouter.post('/verify-razorpay', userAuth, verifyRazorPay);

orderRouter.post('/user-orders', userAuth, userOrders);

export default orderRouter;
