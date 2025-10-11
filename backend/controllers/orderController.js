import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from 'stripe';
import razorpay from 'razorpay';

const currency = 'inr';
const DeliveryCharge = 30;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        if(!userId || !items || !amount || !address){
            return res.json({success: false, message: 'All fields are required'});
        }

        const orderData = {
            userId,
            items,
            amount,
            paymentMethod: 'COD',
            payment: false,
            address,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);

        if(!newOrder) {
            return res.json({success: false, message: 'Order failed, try again'});
        }
        await newOrder.save();

        await userModel.findByIdAndUpdate(userId, {cartData: {}});
        res.json({success: true, message: 'Order placed successfully'});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const placeOrderStripe = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;
    
        if(!userId || !items || !amount || !address || !origin){
            return res.json({success: false, message: 'All fields are required'});
        }
    
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'Stripe',
            payment: false,
            date: Date.now()
        }
    
        const newOrder = await orderModel(orderData);
        await newOrder.save();
    
        const line_items = items.map((item)=>({
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }));
    
        line_items.push({
            price_data: {
                currency: currency,
                product_data: {
                    name: 'Delivery Charges'
                },
                unit_amount: DeliveryCharge * 100
            },
            quantity: 1
        });
    
        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: 'payment'
        });
    
        return res.json({success: true, session_url: session.url});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const verifyStripe = async (req, res) => {
    const { orderId, success, userId } = req.body;

    try {
        if(success === 'true'){
            await orderModel.findByIdAndUpdate(orderId, {payment: true});
            await userModel.findByIdAndUpdate(userId, {cartData: {}});
            res.json({success: true});
        }
        else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({success: false});
        }
    } catch (error) {
        console.log(error.message);
        res.json({success: true, message: error.message});
    }
}

const placeOrderRazorpay = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;
    
        if(!userId || !items || !amount || !address || !origin){
            return res.json({success: false, message: 'All fields are required'});
        }
    
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: 'Razorpay',
            payment: false,
            date: Date.now()
        }
    
        const newOrder = await orderModel(orderData);
        await newOrder.save();

        const options = {
            amount: amount * 100,
            currency: currency.toUpperCase(),
            receipt: newOrder._id.toString()
        }
        razorpayInstance.orders.create(options, (error, order)=>{
            if(error){
                console.log(error)
                return res.json({success: false, message: error.message});
            }
            res.json({success: true, order});
        });

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const deleteUnpaidOrder = async (req, res) => {
    try {
        const { orderId } = req.body;

        if (!orderId) {
            return res.json({ success: false, message: "Order ID is required" });
        }

        const deletedOrder = await orderModel.findByIdAndDelete(orderId);

        if (!deletedOrder) {
            return res.json({ success: false, message: "Order not found" });
        }

        res.json({ success: true, message: "Order deleted successfully" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};

const verifyRazorPay = async (req, res) => {
    try { 
        const { userId, response } = req.body;
    
        const orderInfo = await razorpayInstance.orders.fetch(response.razorpay_order_id);
        if(orderInfo.status === 'paid'){
            await orderModel.findByIdAndUpdate(orderInfo.receipt, {payment: true});
            await userModel.findByIdAndUpdate(userId, {cartData: {}});
            res.json({success: true, message: "Payment successful"});
        }
        else {
            await orderModel.findByIdAndDelete(orderInfo.receipt);
            res.json({success: false});
        }

    } catch (error) {
        console.log(error.message);
        res.json({success: true, message: error.message});
    }
}

const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({success: true, orders});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const userOrders = async (req, res) => {
    try {
        const { userId } = req.body;
        if(!userId) {
            res.json({success: false, message: 'UserId is required'});
        }

        const orders = await orderModel.find({userId});
        res.json({success: true, orders});
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});  
    }    
}

const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        if(!orderId || !status) {
            return res.json({success: false, message: 'All fields are required'});
        }

        await orderModel.findByIdAndUpdate(orderId, {status});
        res.json({success: true, message: 'Status Updated'});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }    
}

export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, updateStatus, userOrders, verifyStripe, verifyRazorPay, deleteUnpaidOrder }