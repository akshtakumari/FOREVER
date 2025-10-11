import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { ShopContextData } from '../context/ShopContext'
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart, showSearch, setRemoveSearch } = useContext(ShopContextData); 
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  const location = useLocation();

  useEffect(()=>{
    window.scrollTo({top: 0, behavior: 'smooth'});

    if(location.pathname === '/collection') {
      setRemoveSearch(true);
    }
    else {
      setRemoveSearch(false);
    }
  }, [location]);  

  const fetchProductData = async () => {
    products.map((item, index) => {
      if(item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  }

  useEffect(()=>{
    fetchProductData();
  }, [products, productId]);

  return productData ? (
    <div className={`${showSearch ? 'pt-10' : 'pt-32'} transition-opacity ease-in duration-500 opacity-100`}>
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {
              productData.image.map((img, index)=>(
                <img onClick={()=>setImage(img)} className='w-[24%] h-28 sm:w-full sm:mb-3 cursor-pointer' src={img} key={index} alt="" />
              ))
            }
          </div>
          <div className="w-full sm:w-[80%]">
            <img className='w-full h-[77vh]' src={image} alt="" />
          </div>
        </div>

        <div className="flex-1">
          <h1 className='font-medium text-2xl'>{productData.name}</h1>
          <div className="images flex items-center gap-1 mt-2">
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_icon} alt="" />
            <img className='w-3' src={assets.star_dull_icon} alt="" />
            <p className='pl-2'>(122)</p>
          </div>
          <p className='mt-4 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-4 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className="flex flex-col gap-4 my-5">
            <p>Select Size</p>
            <div className="flex gap-2">
              {
                productData.sizes.map((item, index)=>(
                  <button key={index}
                    onClick={()=>setSize(item)}
                    className={`border py-2 px-4 bg-gray-100 ${item === size ? 'border-orange-500' : ''}`}
                  >
                    {item}
                  </button>
                ))
              }
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id, size)} 
            className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
          >
            ADD TO CART
          </button>
          <hr className='mt-8 sm:w-4/5' />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex">
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border p-6 text-sm text-gray-500">
          <p>An e-commerce website is an online platform that facilitates the buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenience, accessibility, and the global reach they offer.</p>
          <p>E-commerce websites typically display products or services along with detailed descriptions, images, prices, and any available variations (e.g., sizes, colors). Each product usually has its own dedicated page with relevant information.</p>
        </div>
      </div>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
