import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { useLocation } from 'react-router-dom'

const Add = ({token}) => {
  const [loading, setLoading] = useState(false);
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const location = useLocation();

  useEffect(()=>{
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append('name', name);
      formData.append('description', description);
      formData.append('price', price);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('bestSeller', bestSeller);
      formData.append('sizes', JSON.stringify(sizes));

      image1 && formData.append('image1', image1);
      image2 && formData.append('image2', image2);
      image3 && formData.append('image3', image3);
      image4 && formData.append('image4', image4);

      const response = await axios.post(backendUrl + '/product/add', formData, {headers: {token}});

      if(response.data.success) {
        toast.success(response.data.message);
        setLoading(false);
        setName('');
        setDescription('');
        setPrice('');
        setSizes([]);
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
      }
      else {
        toast.error(response.data.message);
        setLoading(false);
      }

    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'>
        <div className="">
          <p className='mb-2'>Upload Image</p>
          <div className="flex gap-2">
            <label htmlFor="image1">
              <img className='w-20 h-20 object-center object-cover' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
              <input onChange={(e)=>setImage1(e.target.files[0])} type="file" id='image1' hidden />
            </label>

            <label htmlFor="image2">
              <img className='w-20 h-20 object-center object-cover' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
              <input onChange={(e)=>setImage2(e.target.files[0])} type="file" id='image2' hidden />
            </label>

              <label htmlFor="image3">
              <img className='w-20 h-20 object-center object-cover' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
              <input onChange={(e)=>setImage3(e.target.files[0])} type="file" id='image3' hidden />
            </label>

              <label htmlFor="image4">
              <img className='w-20 h-20 object-center object-cover' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
              <input onChange={(e)=>setImage4(e.target.files[0])} type="file" id='image4' hidden />
            </label>
          </div>
        </div>

        <div className="w-full">
          <p className='mb-2'>Product name</p>
          <input 
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className='w-full max-w-[500px] px-3 py-2 bg-white'
            type="text" placeholder='Type here' required
          />
        </div>

        <div className="w-full mt-2">
          <p className='mb-2'>Product description</p>
          <textarea 
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            className='w-full max-w-[500px] px-3 py-2 bg-white' 
            type="text" placeholder='Write content here' required 
          />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
          <div className="">
            <p className='mb-2'>Product category</p>
            <select onChange={(e)=>setCategory(e.target.value)} className='w-full px-3 py-2' >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>
          <div className="">
            <p className='mb-2'>Sub category</p>
            <select onChange={(e)=>setSubCategory(e.target.value)} className='w-full px-3 py-2' >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>
          <div className="">
            <p className='mb-2'>Product Price</p>
            <input 
              value={price}
              onChange={(e)=>setPrice(e.target.value)}
              className='w-full px-3 py-2 sm:w-[13.5vw]' 
              type="Number" placeholder='Enter price' required />
          </div>
        </div>

        <div className="">
          <p className='mb-2'>Product Sizes</p>
          <div className="flex gap-3">
            <div onClick={()=>setSizes(prev => prev.includes('S') ? prev.filter(item => item !== 'S') : [...prev, 'S'])}>
              <p className={`${sizes.includes('S') ? 'bg-pink-200' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>S</p>
            </div>

            <div onClick={()=>setSizes(prev => prev.includes('M') ? prev.filter(item => item !== 'M') : [...prev, 'M'])}>
              <p className={`${sizes.includes('M') ? 'bg-pink-200' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>M</p>
            </div>

            <div onClick={()=>setSizes(prev => prev.includes('L') ? prev.filter(item => item !== 'L') : [...prev, 'L'])}>
              <p className={`${sizes.includes('L') ? 'bg-pink-200' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>L</p>
            </div>

            <div onClick={()=>setSizes(prev => prev.includes('XL') ? prev.filter(item => item !== 'XL') : [...prev, 'XL'])}>
              <p className={`${sizes.includes('XL') ? 'bg-pink-200' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>XL</p>
            </div>

            <div onClick={()=>setSizes(prev => prev.includes('XXL') ? prev.filter(item => item !== 'XXL') : [...prev, 'XXL'])}>
              <p className={`${sizes.includes('XXL') ? 'bg-pink-200' : 'bg-slate-200'} px-3 py-1 cursor-pointer`}>XXL</p>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-2">
          <input onChange={()=>setBestSeller(prev => !prev)} checked={bestSeller} type="checkbox" id='bestseller' />
          <label className='cursor-pointer' htmlFor="bestseller">Add to bestseller</label>
        </div>

        <button type='submit' className={`${loading ? 'bg-gray-700' : 'bg-black'} w-28 py-3 mt-4 text-white`}>
          {loading ? 'Adding...' : 'ADD'}
        </button>
      </form>
    </div>
  )
}

export default Add
