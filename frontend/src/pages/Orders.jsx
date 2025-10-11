import React, { useContext, useEffect, useState } from 'react';
import { ShopContextData } from '../context/ShopContext';
import Title from '../components/Title';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const Orders = () => {
  const { backendUrl, navigate, token, currency, showSearch, user } = useContext(ShopContextData);
  const [orderData, setOrderData] = useState([]);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  const loadOrderData = async () => {
    try {
      if (!token || !user?._id) return;

      const response = await axios.post(
        `${backendUrl}/order/user-orders`,
        { userId: user._id },
        { headers: { token } }
      );

      if (response.data.success) {
        let allOrdersItem = [];
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            item.status = order.status;
            item.payment = order.payment;
            item.paymentMethod = order.paymentMethod;
            item.date = order.date;
            allOrdersItem.push(item);
          });
        });

        setOrderData(allOrdersItem.reverse());
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [user, token]);

  return (
    <div className={`${showSearch ? 'pt-8' : 'pt-28'}`}>
      <div className="text-2xl">
        <Title text1="MY" text2="ORDERS" />
      </div>

      <div>
        {orderData.length > 0 ? (
          orderData.map((item, index) => (
            <div
              key={index}
              className="py-3 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex items-center gap-6 text-sm">
                <img
                  onClick={() => navigate(`/product/${item._id}`)}
                  className="w-16 sm:w-20 cursor-pointer"
                  src={item.image[0]}
                  alt={item.name}
                />
                <div>
                  <p className="sm:text-base font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 mt-1 text-base text-gray-700">
                    <p className="text-lg">
                      {currency}
                      {item.price}
                    </p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>
                  <p className="mt-1">
                    Date:{' '}
                    <span className="text-gray-400">
                      {new Date(item.date).toDateString()}
                    </span>
                  </p>
                  <p className="mt-1">
                    Payment:{' '}
                    <span className="text-gray-400">{item.paymentMethod}</span>
                  </p>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <p className={`min-w-2 h-2 rounded-full ${item.status === 'Cancelled' ? 'bg-red-500' : 'bg-green-600'}`}></p>
                  <p className="text-sm md:text-base">{item.status}</p>
                </div>
                <button
                  onClick={loadOrderData}
                  className="cursor-pointer border px-4 py-2 text-sm font-medium rounded-sm hover:bg-gray-100"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center mt-5">
            No orders found. Start shopping now!
          </p>
        )}
      </div>
    </div>
  );
};

export default Orders;