import React, { useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Orders from './pages/Orders'
import Cart from './pages/Cart'
import PlaceOrder from './pages/PlaceOrder'
import Product from './pages/Product'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import { ToastContainer } from 'react-toastify';
import { ReactLenis } from 'lenis/react'
import Profile from './pages/Profile'
import { ShopContextData } from './context/ShopContext'
import Verify from './pages/Verify'

const App = () => {
  const { profilePopUp, setProfilePopUp } = useContext(ShopContextData);

  const showProfilePopUp = () => {
    if(profilePopUp) {
      setProfilePopUp(false);
    }
  }

  return (
    <ReactLenis root>
      <div onClick={showProfilePopUp} className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
        <ToastContainer/>
        <Navbar/>
        <SearchBar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/collection' element={<Collection/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/orders' element={<Orders/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/place-order' element={<PlaceOrder/>}/>
          <Route path='/verify' element={<Verify/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
        </Routes>
        <Footer/>
      </div>
    </ReactLenis>
  )
}

export default App
