import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js'

const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestSeller } = req.body;

        if(!name || !description || !price || !category || !subCategory || !sizes ) {
            return res.json({success: false, message: "All fields are required"});
        }

        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined);

        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                let result = await cloudinary.uploader.upload(item.path, {resource_type: 'image'});
                return result.secure_url;
            })
        );
        if(imagesUrl.length === 0) {
            return res.json({success: false, message: "At least one image is required"});
        }

        const product = new productModel({
            name, 
            description, 
            price: Number(price), 
            category,
            subCategory, 
            image: imagesUrl,
            sizes: JSON.parse(sizes), 
            bestSeller: bestSeller === "true" ? true : false,
            date: Date.now()
        });
        if(!product) {
            return res.json({success: false, message: "Error adding product"});
        }

        await product.save();

        return res.json({success: true, message: "Product Added"});
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const listProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        if(!products) {
            return res.json({success: false, message: 'No products found'});
        }

        return res.json({products, success: true, message: 'Product Finded successfully'})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});
    }
}

const removeProduct = async (req, res) => {
    try {
        const productData = await productModel.findById(req.body._id); 
        if(!productData) {
            return res.json({ success: false, message: 'Product not found' });
        }

        if (productData.image && productData.image.length > 0) {
            for (const img of productData.image) {
                const publicId = img.split('/').pop().split('.')[0];
                await cloudinary.uploader.destroy(publicId);
            }
        }

        const product = await productModel.findByIdAndDelete(productData._id);
        if(!product) {
            return res.json({success: false, message: 'Error removing product'});
        }

        return res.json({success: true, message: 'Product Removed'});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});  
    }
}

const singleProduct = async (req, res) => {
    try {
        const product = await productModel.findById(req.body._id);
        if(!product) {
            return res.json({success: false, message: 'Product not found'});
        } 
        return res.json({success: true, product, message: 'Product find successfully'})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message});  
    }
}

export {
    addProduct,
    listProducts,
    removeProduct,
    singleProduct
}