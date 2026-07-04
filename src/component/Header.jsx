import React from 'react'
import hero1 from '../assets/hero1.png'
import hero from '../assets/hero.png'
import { FaUserDoctor } from "react-icons/fa6";


function Header() {
  
  return (
   
    <div className='flex flex-col md:flex-row flex-wrap bg-red-700 border-4 border-red-900 rounded-lg px-6 md:px-10 lg:px-20 mt-10 hover:scale-105 transition-all duration-300 '>
      {/*------left side --------*/}
        <div className='md:w-1/2 flex flex-col items-center md:items-start justify-center gap-4 py-10 m-auto md:py-[6vw] md:mb-[-30px]'>
            <p className='text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight md:leadign-tight text-center '>Book Appointment <br /> With Doctor's</p>
            <div className='flex flex-col md:flex-row items-center font-light gap-4'>
                <img className='w-28 md:block hidden hover:scale-105 transition-all duration-300' src={hero1}/>
                <p className='text-white font-sm text-center'>Browse doctor's according to your problem<br className='hidden sm:block'/> Schedule your appointment </p>
            </div>
            <a className='flex items-center text-white border-4 hover:text-red-900 font-bold hover:bg-white border-red-900 rounded-full p-4 hover:scale-105 transition-all duration-300' href='#speciality'>Book  -<FaUserDoctor />ppointment  </a>
        </div>
        {/*------right side --------*/}
        <div className='sm:w-1/3 md:w-1/2 relative'>
            <img className='w-full md:absolute bottom-0 h-auto rounded-lg text-white' src={hero} alt='hero'/>
        </div>
    </div>
  )
}

export default Header
