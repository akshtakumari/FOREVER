import React, { useContext, useEffect, useState } from 'react'
import { ShopContextData } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem'
import NewsLetterBox from '../components/NewsLetterBox'
import { useLocation } from 'react-router-dom'

const Collection = () => {
  const { products, showSearch, search, setRemoveSearch } = useContext(ShopContextData);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState('relavent');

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

  const toggleCategory = (e) => {
    if(category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setCategory(prev => [...prev, e.target.value]);
    }
  }

  const toggleSubCategory = (e) => {
    if(subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    }
    else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if(showSearch && search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if(category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if(subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProducts(productsCopy);
  }

  const sortProduct = () => {
    let filterProductCopy = filterProducts.slice()
    
    switch(sortType) {
      case 'low-high':
        setFilterProducts(filterProductCopy.sort((a, b)=>(a.price - b.price)));
        break;
      
      case 'high-low':
        setFilterProducts(filterProductCopy.sort((a, b)=>(b.price - a.price)));
        break;
      
        default: 
          applyFilter();
          break;
    }
  }

  useEffect(()=>{
    applyFilter();
  }, [category, subCategory, search, products]);

  useEffect(()=>{
    sortProduct();
  }, [sortType]);

  return (
    <div>
      <div className={`flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 mb-28 ${showSearch ? '' : 'mt-20'}`}>
        <div className="min-w-60">
          <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>
            FILTERS
            <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
          </p>
          <div className={`border rounded border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleCategory} value={'Men'} /> Men
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleCategory} value={'Women'} /> Women
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleCategory} value={'Kids'} /> Kids
              </p>
            </div>
          </div>

          <div className={`border rounded border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
            <p className='mb-3 text-sm font-medium'>TYPE</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleSubCategory} value={'Topwear'} /> Topwear
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleSubCategory} value={'Bottomwear'} /> Bottomwear
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type="checkbox" onChange={toggleSubCategory} value={'Winterwear'} /> Winterwear
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center text-base sm:text-2xl mb-4">
            <Title text1={'ALL'} text2={'COLLECTIONS'}/>
            <select 
              onChange={(e)=>setSortType(e.target.value)}
              className='-mt-3 rounded border-2 border-gray-300 text-sm py-2 px-1'
            >
              <option value="relavent">Sort by: Relavent</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {
              filterProducts.map((item, index)=>(
                <ProductItem 
                  key={index}
                  name={item.name}
                  id={item._id}
                  price={item.price}
                  image={item.image}
                />
              ))
            }
          </div>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default Collection
