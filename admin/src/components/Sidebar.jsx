import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-[88vh] border-r-2 mt-[12vh]'>
      <div className="fixed w-[18%]">
        <div className="flex flex-col gap-4 pt-11 pl-[20%] text-[15px]">
          <NavLink to='/add' className='flex items-center gap-3 border-2 border-gray-300 border-r-0 px-3 py-2 rounded-l'>
            <img className='w-5 h-5' src={assets.add_icon} alt="" />
            <p className='hidden md:block'>Add items</p>
          </NavLink>
        </div>
        <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
          <NavLink to='/list' className='flex items-center gap-3 border-2 border-gray-300 border-r-0 px-3 py-2 rounded-l'>
            <img className='w-5 h-5' src={assets.order_icon} alt="" />
            <p className='hidden md:block'>List Items</p>
          </NavLink>
        </div>
        <div className="flex flex-col gap-4 pt-6 pl-[20%] text-[15px]">
          <NavLink to='/orders' className='flex items-center gap-3 border-2 border-gray-300 border-r-0 px-3 py-2 rounded-l'>
            <img className='w-5 h-5' src={assets.order_icon} alt="" />
            <p className='hidden md:block'>Orders</p>
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
