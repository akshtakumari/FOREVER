import React, { useContext, useEffect } from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsLetterBox from '../components/NewsLetterBox'
import { useLocation } from 'react-router-dom'
import { ShopContextData } from '../context/ShopContext'
 
const Home = () => {
  const { setRemoveSearch } = useContext(ShopContextData);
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
    <div className='min-h-dvh'>
      <Hero/>
      <LatestCollection/>
      <BestSeller/>
      <OurPolicy/>
      <NewsLetterBox/>
    </div>
  )
}

export default Home
