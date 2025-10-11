import React, { useContext, useEffect, useState } from 'react';
import { ShopContextData } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { useLocation } from 'react-router-dom';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate, showSearch, setRemoveSearch } = useContext(ShopContextData);
  const [cartData, setCartData] = useState([]);
  const location = useLocation();
  const [orderLoading, setOrderLoading] = useState(false);
  const [ShoppingLoading, setShoppingLoading] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setRemoveSearch(location.pathname === '/collection');
  }, [location, setRemoveSearch]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const size in cartItems[items]) {
          if (cartItems[items][size] > 0) {
            tempData.push({
              _id: items,
              size: size,
              quantity: cartItems[items][size]
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  return (
    <div className={`${showSearch ? 'mt-7' : 'mt-28'}`}>
      <div className="text-2xl mb-3">
        <div className="text-2xl font-medium mb-3">
          <Title text1="YOUR" text2="CART" />
        </div>

        {cartData.length === 0 ? (
          <div className="text-center py-10 text-gray-600">
            <p>Your cart is empty 😢</p>
            <button
              onClick={() => {
                setShoppingLoading(true);
                navigate('/collection');
                setShoppingLoading(false);
              }}
              className={`${ShoppingLoading ? 'bg-gray-700' : 'bg-black'} mt-4 text-white px-6 py-2`}
            >
              {ShoppingLoading ? 'Loading...' : 'START SHOPPING'}
            </button>
          </div>
        ) : (
          <div>
            {[...cartData].reverse().map((item, index) => {
              const productData = products.find((product) => product._id === item._id);

              if (!productData) return null;

              return (
                <div
                  key={index}
                  className="py-3 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
                >
                  <div className="flex items-start gap-6">
                    <img
                      onClick={() => navigate(`/product/${item._id}`)}
                      className="w-16 sm:w-20 cursor-pointer"
                      src={productData.image[0]}
                      alt={productData.name}
                    />
                    <div>
                      <p className="text-xs sm:text-lg font-medium">{productData.name}</p>
                      <div className="flex items-center gap-5 mt-2">
                        <p>{currency}{productData.price}</p>
                        <p className="px-2 text-sm sm:px-3 sm:py-1 border bg-slate-50">{item.size}</p>
                      </div>
                    </div>
                  </div>

                  <input
                    onChange={(e) =>
                      e.target.value === '' || e.target.value === '0'
                        ? null
                        : updateQuantity(item._id, item.size, Number(e.target.value))
                    }
                    className="border max-w-10 text-sm sm:max-w-20 px-1 sm:px-2 py-1"
                    type="number"
                    min={1}
                    value={item.quantity}
                  />

                  <img
                    onClick={() => updateQuantity(item._id, item.size, 0)}
                    className="w-4 mr-4 sm:w-5 cursor-pointer"
                    src={assets.bin_icon}
                    alt="Remove"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {cartData.length > 0 && (
        <div className="flex justify-end my-20">
          <div className="w-full sm:w-[450px]">
            <CartTotal />
            <div className="w-full text-end">
              <button
                onClick={() => {
                  setOrderLoading(true);
                  navigate('/place-order');
                  setOrderLoading(false);
                }}
                className={`${orderLoading ? 'bg-gray-700' : 'bg-black'} text-white text-sm my-8 px-8 py-3`}
              >
                {orderLoading ? 'Processing...' : 'PLACE ORDER'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
