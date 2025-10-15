import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-32 text-sm'>
        <div className="">
          <img className='mb-5 w-32 ' src={assets.logo} alt="" />
          <p className='w-full md:w-2/3 text-gray-600'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. In vitae unde eum aliquam quas, odio non laborum quidem iure est, mollitia eos, voluptate atque asperiores laudantium necessitatibus velit rerum similique.
          </p>
        </div>
        <div className="">
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="">
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+91 415 555-0132</li>
            <li>akshtayadav2002@gmail.com</li>
          </ul>
        </div>
      </div>
      <div className="">
          <hr />
          <p className='text-sm text-center py-5'>Copyright 2025@ forever.com - All Right Reserved.</p>
        </div>
    </div>
    )

}

export default Footer
