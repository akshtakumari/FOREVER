import React, { useContext, useState, useEffect } from 'react'
import { ShopContextData } from '../context/ShopContext';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const { showSearch, setRemoveSearch, token, setToken, navigate, backendUrl } = useContext(ShopContextData);
  const [currentState, setCurrentState] = useState('Login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true); 

    try {
      if(currentState === 'Sign Up') {
        const response = await axios.post(backendUrl + '/user/register', {name, email, password});

        if(response.data.success) {
          localStorage.setItem('user', JSON.stringify(response.data.newUser));
          toast.success(response.data.message);
          setLoading(false);
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          setName('');
          setEmail('');
          setPassword('');
        }
        else {
          setName('');
          setEmail('');
          setPassword('');
          setLoading(false);
          toast.error(response.data.message);
        }

      }
      else {
        const response = await axios.post(backendUrl + '/user/login', {email, password});

        if(response.data.success) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
          toast.success(response.data.message);
          setLoading(false);
          setToken(response.data.token);
          localStorage.setItem('token', response.data.token);
          setEmail('');
          setPassword('');
        }
        else {
          setEmail('');
          setPassword('');
          setLoading(false);
          toast.error(response.data.message);
        }
      }

    } catch (error) {
      toast.error(error.message);
      setLoading(false);
      setName('');
      setEmail('');
      setPassword('');
    }
  }

  useEffect(()=>{
    if(token){
      navigate('/');
    }
    else {
      navigate('/login');
    }
  }, [token]);

  const location = useLocation();

  useEffect(()=>{
    window.scrollTo({ top: 0, behavior: "smooth" });

    if(location.pathname === '/collection') {
      setRemoveSearch(true);
    }
    else {
      setRemoveSearch(false);
    }
  }, [location]);

  return (
    <form onSubmit={onSubmitHandler} className={`${showSearch ? '' : 'mt-20'} flex flex-col items-center w-[90%] sm:max-w-96 m-auto gap-4 text-gray-800`}>
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      {
        currentState === 'Login' ? '' : 
          <input 
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className='w-full px-3 py-2 border border-gray-800' 
            type="text" placeholder='Name' required 
          /> 
      }

      <input 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className='w-full px-3 py-2 border border-gray-800' 
        type="email" placeholder='Email' required 
      />

      <input 
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className='w-full px-3 py-2 border border-gray-800' 
        type="password" placeholder='Password' required 
      />

      <div className="w-full flex justify-between text-sm -mt-[8px]">
        <p className='cursor-pointer text-blue-600'>Forgot your password?</p>
        {
          currentState === 'Login'
          ? <p onClick={()=>setCurrentState('Sign Up')} className='cursor-pointer text-blue-600'>Create account</p>
          : <p onClick={()=>setCurrentState('Login')} className='cursor-pointer text-blue-600'>Login Here</p>
        }
      </div>
      <button 
        className={`${loading ? 'bg-gray-700' : 'bg-black'} text-white font-light px-8 py-2 mt-4`}
      >
        {loading
          ? (currentState === 'Sign Up' ? 'Signing up...' : 'Signing in...') 
          : (currentState === 'Sign Up' ? 'Sign up' : 'Sign in')
        }
      </button>
    </form>
  )
}

export default Login