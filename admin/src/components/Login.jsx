import React, { useState} from 'react'
import axios from 'axios'
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const Login = ({setToken}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            setLoading(true);

            const response = await axios.post(backendUrl + '/user/admin', {email, password});
            if(response.data.success) {
                setToken(response.data.token);
                setLoading(false);
            }
            else {
                toast.error(response.data.message);
                setLoading(false);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
            setLoading(false);
        }
    }

  return (
    <div className='min-h-screen w-full flex items-center justify-center'>
        <div className="bg-white shadow-xl rounded-lg px-8 py-6 max-w-md">
            <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>
            <form onSubmit={onSubmitHandler}>
                <div className="mb-3 min-w-72">
                    <p className='text-base font-semibold text-gray-700 mb-2'>Email Address</p>
                    <input 
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                        type="email" placeholder='your@gmail.com' required
                    />
                </div>
                <div className="mb-3 min-w-72">
                    <p className='text-base font-semibold text-gray-700 mb-2'>Password</p>
                    <input 
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className='rounded-md w-full px-3 py-2 border border-gray-300 outline-none'
                        type="password" placeholder='password' required
                    />
                </div>
                <button  type='submit'
                    className={`${loading ? 'bg-gray-700' : ' bg-black'} mt-2 w-full font-medium text-lg py-2 px-4 rounded-md text-white cursor-pointer`}
                >
                    { loading ? 'Logging in...' : 'Login' }
                </button>
            </form>
        </div>
    </div>
  )
}

export default Login