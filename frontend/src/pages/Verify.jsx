import React, { useEffect } from 'react'
import { useContext } from 'react';
import { ShopContextData } from '../context/ShopContext';
import { useSearchParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Verify = () => {
    const { setRemoveSearch, navigate, token, setCartItems, backendUrl, user } = useContext(ShopContextData); 
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();

    const success = searchParams.get('success');
    const orderId = searchParams.get('orderId');

    const verifyPayment = async () => {
        try {
            if(!user) {
                return null;
            }

            const response = await axios.post(backendUrl + '/order/verify-stripe', 
                {success, orderId, userId: user?._id},
                {headers: {token}}
            );
            if(response.data.success){
                setCartItems([]);
                navigate('/orders')
            }
            else {
                navigate('/cart')
            }

        } catch (error) {
            console.log(error.message);
            toast.error(error.message);
        }
    }

    useEffect(()=>{
        verifyPayment();
    }, [user]);

    useEffect(()=>{
        window.scrollTo({top: 0, behavior: 'smooth'});

        if(location.pathname === '/collection') {
            setRemoveSearch(true);
        }
        else {
            setRemoveSearch(false);
        }
    }, [location]);  

  return null;
}

export default Verify
