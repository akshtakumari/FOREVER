import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = ({setToken}) => {
  const [loading, setLoading] = useState(false);

  const allowLogout = () => {
    const confirm = window.confirm("Are you sure you want to logout?");
    if(confirm) {
      setLoading(true);
      setToken('');
      localStorage.removeItem('token');
    } else {
      setLoading(false);
      return;
    }
  }

  return (
    <div className='h-[12vh] shadow-md w-full flex items-center py-2 px-[4%] justify-between top-0 left-0 fixed z-50 bg-gray-50'>
      <img className='w-[max(10%,80px)]' src={assets.logo} alt="Logo" />
      <button 
        onClick={allowLogout}
        className={`${loading ? 'bg-gray-800' : ''} bg-gray-600 text-white px-5 py-2 sm:px-7 rounded-full text-xs sm:text-sm`}
      >
        { loading ? 'Logging out...' : 'Logout' }
      </button>
    </div>
  )
}

export default Navbar
