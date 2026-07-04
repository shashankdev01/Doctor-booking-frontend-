import React from 'react'
import banner from '../assets/Banner.png'
import { useNavigate } from 'react-router-dom';

function Banner() {
const navigate = useNavigate();
  return (
    <div className='flex bg-red-700 border-4 border-red-900 rounded-lg px-6 my-24  hover:scale-105 transition-all duration-300'>
      {/* left side  */}
      <div className='flex-1 py-8 sm:py-10 md:py-12 lg:py-18 lg:pl-5 space-y-4'>
            <div className='space-y-4'>
                <h1 className='text-white   font-bold text-2xl'>Book Appointment</h1>
                <p className='text-white   font-semibold text-4xl'>With 100+ Trusted Doctor's </p>
            </div>
            <button onClick={()=> {navigate('/login'),scrollTo(0,0)}} className='hover:scale-105 transition-all duration-300 hover:text-red-900 bg-red-700 border-4 border-red-900 rounded-full hover:bg-white text-white p-2 font-bold  '>Create Account</button>
      </div>
      {/* right side */}

      <div className='relative hidden md:block md:w-1/2 lg:w-[370px]'>
        <img className='w-full   absolute bottom-0 right-0 max-w-md' src={banner} alt='banner'/>
      </div>
    </div>
  )
}

export default Banner
