import React, { useContext, useEffect } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'
import { ShopContextData } from '../context/ShopContext'
import { useLocation } from 'react-router-dom'

const Contact = () => {
  const { showSearch, setRemoveSearch } = useContext(ShopContextData);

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
    <div className={`${showSearch ? '' : 'mt-20'}`}>
      <div className="text-center text-2xl pt-10">
        <Title text1={'CONTACT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt="" />
        <div className="flex flex-col justify-center items-start gap-6">
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>54709 willms Station <br /> Suite 350, Delhi, India</p>
          <p className='text-gray-500'>Tel: (415) 555-0132 <br /> Email: akshtayadav2002@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'>Career at Forever</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='cursor-pointer border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default Contact
