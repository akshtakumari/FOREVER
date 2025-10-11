import React, { useContext, useState, useEffect } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { ShopContextData } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const PlaceOrder = () => {
  const [method, setmethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const { navigate, user, showSearch, backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products } = useContext(ShopContextData);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: '',
    phone: ''
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData(data => ({...data, [name]:value}));
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        try {
          const { data } = await axios.post(backendUrl + '/order/verify-razorpay', {response, userId: user._id}, {headers: {token}});
          if(data.success){
            navigate('/orders');
            setCartItems({});
          }

        } catch (error) {
          console.log(error.message);
          toast.error(error.message);
        }
      },
      modal: {
      ondismiss: async () => {
        try {
          await axios.post(backendUrl + "/order/delete-order", { orderId: order.receipt }, { headers: { token } });
          toast.info("Order canceled successfully");
        } catch (err) {
          console.log(err.message);
          toast.error("Failed to cancel order");
        }
      },
    },
    }
    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      let orderItems = [];

      for(const items in cartItems){
        for(const item in cartItems[items]){
          if(cartItems[items][item] > 0){
            const itemInfo = structuredClone(products.find(product => product._id === items));
            if(itemInfo){
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }
      let orderData = {
        userId: user._id,
        address: formData,
        items: orderItems, 
        amount: getCartAmount() + delivery_fee
      }

      switch(method) {
        case 'COD':
          const response = await axios.post(backendUrl + '/order/place-order', orderData, {headers: {token}});
          if(response.data.success) {
            setCartItems({});
            navigate('/orders');
            setLoading(false);
          } else {
            toast.error(response.data.message);
            setLoading(false);
          }
          break;

        case 'stripe':
          const responseStripe = await axios.post(backendUrl + '/order/place-order-stripe', orderData, {headers: {token}});
          if(responseStripe.data.success) {
            setLoading(false);
            const { session_url } = responseStripe.data;
            window.location.replace(session_url);
          }
          if(responseStripe.data.success === false){
            toast.error("Failed to create order");
            setLoading(false);
          }
           else {
            toast.error(responseStripe.data.message);
            setLoading(false);
          }
          break;

        case 'razorpay':
          const responseRazorpay = await axios.post(backendUrl + '/order/place-order-razorpay', orderData, {headers: {token}});
          if(responseRazorpay.data.success){
            const order = responseRazorpay.data.order;
            initPay(order);
            setLoading(false);
          }
          if(responseRazorpay.data.success === false){
            toast.error("Failed to create order");
            setLoading(false);
          }
          break;

        default: 
          break;
      }
    } catch (error) {
      setLoading(false);
      console.log(error.message);
      toast.error(error.message);
    }
  }

  const location = useLocation();

  useEffect(()=>{
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <form onSubmit={onSubmitHandler} className={`${showSearch ? '' : 'sm:pt-28'} flex flex-col sm:flex-row justify-between gap-4 pt-5 min-h-[80vh]`}>
      <div className="flex flex-col gap-4 w-full sm:max-w-[450px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className="flex gap-3">
          <input
            required 
            onChange={onChangeHandler}
            value={formData.firstName}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="text" placeholder='First name' name='firstName'
          />
          <input
            onChange={onChangeHandler}
            value={formData.lastName}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="text" placeholder='Last name' name='lastName'
          />
        </div>
        <input
          required 
          onChange={onChangeHandler}
          value={formData.email}
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
          type="email" placeholder='Email address' name='email'
        />
        <input
          required 
          onChange={onChangeHandler}
          value={formData.street}
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
          type="text" placeholder='Street' name='street'
        />
        <div className="flex gap-3">
          <input
            required 
            onChange={onChangeHandler}
            value={formData.city}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="text" placeholder='City' name='city'
          />
          <input
            required 
            onChange={onChangeHandler}
            value={formData.state}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="text" placeholder='State' name='state'
          />
        </div> 
        <div className="flex gap-3">
          <input
            required 
            onChange={onChangeHandler}
            value={formData.pincode} 
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="number" placeholder='Pin code' name='pincode'
          />
          <input
            required 
            onChange={onChangeHandler}
            value={formData.country}
            className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
            type="text" placeholder='Country' name='country'
          />
        </div>
        <input
          required 
          onChange={onChangeHandler}
          value={formData.phone}
          className='border border-gray-300 rounded py-1.5 px-3.5 w-full' 
          type="number" placeholder='Phone' name='phone'
        />
      </div>
      
      <div className="mt-10">
        <div className="mt-10 min-w-80">
          <CartTotal/>
        </div>
        <div className="mt-12">
          <Title text1={'PAYMENT'} text2={'METHOD'}/>
          <div className="flex gap-3 flex-col lg:flex-row">
            <div 
              onClick={()=>setmethod('stripe')} 
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method == 'stripe' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div 
              onClick={()=>setmethod('razorpay')} 
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method == 'razorpay' ? 'bg-green-400' : ''}`}></p>
              <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div>
            <div 
              onClick={()=>setmethod('COD')} 
              className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
            >
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method == 'COD' ? 'bg-green-400' : ''}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button type='submit'
              className={`${loading ? 'bg-gray-700' : 'bg-black'} text-white px-16 py-3 text-sm`}
            >
              {loading ? 'Processing...' : 'PLACE ORDER'}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
