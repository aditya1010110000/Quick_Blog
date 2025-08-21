import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext';

const Navbar = () => {

    const {navigate, token} = useAppContext()

  return (
    <div className='flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32'>
        <img onClick={() => navigate('/')} src={assets.logo} alt="logo" className='w-32 cursor-pointer sm:w-44' />
        <button className='gap-2 text-white text-sm cursor-pointer rounded-full bg-primary px-10 py-2.5 flex items-center'>{token? 'Dashboard' : 'Login'}
            <img onClick={() => navigate('/admin')} src={assets.arrow} alt="arrow" className='w-3' />
        </button>
    </div>
  )
}

    // <App />
export default Navbar