  import React, { createContext, useEffect, useState } from 'react'
  import { toast } from 'react-toastify'
  import { useNavigate } from 'react-router-dom'
  import axios from 'axios'

  export const ShopContextData = createContext();

  const ShopContext = (props) => {
    const currency = '₹';
    const delivery_fee = 30;
    const [search, setSerach] = useState("");
    const [showSearch, setShowSearch] = useState(false);
    const [removeSearch, setRemoveSearch] = useState(false);
    const [cartItems, setCartItems] = useState({});
    const navigate = useNavigate();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;
    const [products, setProducts] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : null);
    const [profilePopUp, setProfilePopUp] = useState(false);
    const [user, setUser] = useState();
    
    useEffect(()=>{
      const user = localStorage.getItem('user');
      setUser(JSON.parse(user));
    }, [token]);

    const addToCart = async (itemId, size) => {
      if(token) {
        try {
          await axios.post(backendUrl + '/cart/add', 
          {
            userId: user._id, itemId, size
          }, 
          {headers : {token}}
        ); 
        
        } catch (error) {
          console.log(error.message);
          toast.error(error.message);
        }
      }
      else {
        toast.info('Login to Continue');
        return navigate('/login');
      }

      if(!size) {
        toast.warning('Select Product Size');
        return;
      }

      let cartData = structuredClone(cartItems);

      if(cartData[itemId]) {
        if(cartData[itemId][size]) {
          cartData[itemId][size] += 1;
        }
        else {
          cartData[itemId][size] = 1;
        }
      }
      else {
        cartData[itemId] = {};
        cartData[itemId][size] = 1
      }

      setCartItems(cartData);

    }

    const getCartCount = () => {
      let totalCount = 0;

      for (const items in cartItems) {
        for (const size in cartItems[items]) {
          try {
            if (cartItems[items][size] > 0) {
              totalCount += cartItems[items][size];
            }
          } catch (error) {
            console.log(error);
          }
        }
      }
      return totalCount;
    };

    const updateQuantity = async (itemId, size, quantity) => {
      if(token) {
        try {
          await axios.post(backendUrl + '/cart/update', 
            { userId: user._id, itemId, size, quantity}, 
            {headers: {token}}
          );
        } catch (error) {
          console.log(error.message);
          toast.error(error.message);
        }
      } else {
        toast.info('Login to Continue');
        return navigate('/login');
      }

      let cartData = structuredClone(cartItems);

      cartData[itemId][size] = quantity;

      setCartItems(cartData);
    }

    const getCartAmount = async => {
      let totalAmount = 0;

      for(const items in cartItems) {
        let itemInfo = products.find((product)=> product._id === items);

        for(const item in cartItems[items]) {
          try {
            if(cartItems[items][item] > 0) {
              totalAmount += itemInfo.price * cartItems[items][item];
            }
          } catch (error) {
            console.log(error)
          }
        }
      }
      return totalAmount;
    }

    const getProductsData = async () => {
      try {
        const response = await axios.get(backendUrl + '/product/list');
        if(response.data.success) {
          setProducts(response.data.products);
        }
        else {
          toast.error(response.data.message);
        }

      } catch (error) {
          console.log(error.message);
          toast.error(error.message);
      }
    }

    const getUserCart = async () => {
      try {
        if(!user) return;

        const response = await axios.post(backendUrl + '/cart/get', {userId: user._id}, {headers: {token}});
        if(response.data.success){
          setCartItems(response.data.cartData);
        }

      } catch (error) {
        console.log(error.message);
        toast.error(error.message);
      }
    }
    
    useEffect(() => {
      getUserCart()
    }, [user]);

    useEffect(()=>{
      getProductsData();
    }, []);

    const value = {
      products, currency, delivery_fee, navigate, backendUrl, setToken, token,
      search, setSerach, showSearch, setShowSearch,removeSearch, setRemoveSearch,
      cartItems, addToCart, getCartCount, updateQuantity, getCartAmount,
      profilePopUp, setProfilePopUp, setUser, user, setCartItems
    };

    return (
      <ShopContextData.Provider value={value}>
        {props.children}
      </ShopContextData.Provider>
    )
  }

  export default ShopContext