import React, { useContext, useState, useEffect, use } from 'react'
import { ShopContextData } from '../context/ShopContext';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user, setUser, showSearch, setRemoveSearch, token, setToken, navigate, backendUrl } = useContext(ShopContextData);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(()=>{
    if(user) {
      setName(name ? name : user.name);
      setEmail(email ? email : user.email);
    }
  }, [user]);

  useEffect(()=>{
    if(!token){
      navigate('/login');
    }
  }, [token]);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setUpdateLoading(true);

    try {
      const confirmUpdate = window.confirm("Are you sure you want to update your profile?");
      if(!confirmUpdate) {
        setUpdateLoading(false);
        return;
      }

      const response = await axios.post(backendUrl + '/user/update', {name, email, password, userId: user._id}, {headers: {token}});

      if(response.data.success) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('token', response.data.token);
        setUser(response.data.user);
        toast.success(response.data.message);
        setUpdateLoading(false);
        setToken(response.data.token);
      }
      else {
        setUpdateLoading(false);
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.message);
      setUpdateLoading(false);
    }
  }

  const deleteHandle = async (event) => {
    event.preventDefault();
    setDeleteLoading(true); 

    try {
      const confirmDelete = window.confirm("Are you sure you want to delete your profile?");
      if(!confirmDelete) {
        setDeleteLoading(false);
        return;
      }

      const response = await axios.post(backendUrl + '/user/delete', {userId: user._id}, {headers: {token}});

      if(response.data.success) {
        navigate('/login');
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser('');
        toast.success(response.data.message);
        setDeleteLoading(false);
        setToken('');
      }
      else {
        setDeleteLoading(false);
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.message);
      setDeleteLoading(false);
    }
  }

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
    <div className="pt-16">
      <form onSubmit={onSubmitHandler} className={`${showSearch ? '' : 'mt-20'} p-5 shadow-lg bg-zinc-50 flex flex-col items-center w-[90%] sm:max-w-96 m-auto gap-4 text-gray-800`}>
        <div className="inline-flex items-center gap-2 mb-2">
          <p className='prata-regular text-3xl'>Profile</p>
          <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
        </div>
        <input 
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className='w-full px-3 py-2 border border-gray-800' 
          type="text" placeholder='Name' required 
        /> 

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
        </div>
        <button 
          className={`${updateLoading ? 'bg-blue-800' : 'bg-blue-600'} text-white font-light px-8 py-2 mt-2 w-full`}
        >
          {updateLoading ? 'Updating...' : 'Update account'}
        </button>
        <button onClick={deleteHandle}
          className={`${deleteLoading ? 'bg-red-800' : 'bg-red-700'} text-white font-light px-8 py-2 mt-2 w-full`}
        >
          {deleteLoading ?  'Deleting...' : 'Delete account'}
        </button>
      </form>
    </div>
  )
}

export default Profile