import express from 'express';
const productRouter = express.Router();
import { addProduct, listProducts, removeProduct, singleProduct } from '../controllers/productController.js';
import upload from '../middlewares/multer.js';
import { adminAuth } from '../middlewares/adminAuth.js';

productRouter.post('/add',
    adminAuth,
    upload.fields([{name: 'image1', maxCount: '1'}, {name: 'image2', maxCount: '1'}, {name: 'image3', maxCount: '1'}, {name: 'image4', maxCount: '1'},]),
    addProduct
);

productRouter.post('/remove',
    adminAuth, 
    removeProduct
);

productRouter.get('/list', listProducts);

productRouter.get('/single', singleProduct);

export default productRouter;