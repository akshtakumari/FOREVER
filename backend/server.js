import express from 'express';
const app = express();
import http from 'http';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';

app.use(express.json());
app.use(cors());

connectDB();
connectCloudinary();

const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

app.use('/user', userRouter);
app.use('/product', productRouter);
app.use('/cart', cartRouter);
app.use('/order', orderRouter);

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});