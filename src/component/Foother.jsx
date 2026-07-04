import React from 'react'
import { AppContext } from '../context/AppContext';
import { useContext } from 'react';
function Foother() {
    
    const { logo } = useContext(AppContext)
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 py-10 mt-40 text-sm-sm'>

        {/* left side */}
        <div>
            <div className='flex items-center text-xl font-bold text-red-700 '>
                 <img className='w-16  ' src={logo} alt='logo'/>
                <h1>Find My Doctor </h1>
            </div>
           
            <p className='w-full md:w-2/3 text-gray-950 leading-6 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br/> Lorem Ipsum has been the industry's standard dummy <br/>text ever since the 1500s, when an unknown printer took a galley<br/> of type and scrambled it to make a type specimen book.</p>
        </div>
         {/* center side */}
        <div>
          <p className='text-xl font-bold text-gray-700 mb-5'>COMPANY</p>  
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About</li>
            <li>Dilivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
         {/* right side */}
        <div>
            <p className='text-xl font-bold text-gray-700 mb-5'>Contact Us.</p> 
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li >+91 -0000 000 000</li>
                <li>shashanksingh.dev01@gmail.com</li>
                <li>LinkedIN</li>
                <li>GitHUb</li>
            </ul>
            
        </div>

      </div>
      <div>
        <hr className='text-gray-950'/>
        <p className='text-sm font-bold text-center  m-5'>Copyright 2026 @shashanksingh.dev01- All Right Reserverd..</p>
      </div>
    </div>
  )
}

export default Foother
