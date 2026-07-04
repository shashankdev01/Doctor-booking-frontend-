import React from 'react'
import about from '../assets/psychologist.jpg'

function Contact() {
  return (
  <div
   className=" w-full h-[300px] sm:h-[400px] md:h-[400px] lg:h-[80vh]  bg-cover bg-center relative    "
  style={{ backgroundImage: `url(${about})` }}
>
      <div >
        <h1 className='text-gray-700 text-2xl md:text-3xl text-center'>CONTACT<span className='text-gray-950'> US</span></h1>
      </div>
      <div className='p-4 mt-8'>
        <h1 className='text-xl md:text-xl font-bold text-center p-1'>📍<span className='text-gray-700'>OUR OFFICE</span></h1>
        <p><small className='text-gray-700  font-bold block text-center p-1'>123 Main Street, Cityville, Country, India</small></p>
        <h1 className='text-xl md:text-xl font-bold text-center p-1 mt-4'>📞<span className='text-gray-700'>CALL US</span></h1>
        <p><small className='text-gray-700  text-center p-1 block    font-bold '>+1 (555) 123-4567</small></p>
        <h1 className='text-xl md:text-xl font-bold text-center p-1 mt-4'>✉️<span className='text-gray-700'>EMAIL US</span></h1>
        <p className='text-gray-700 text-center p-1 block cursor-pointer  font-bold'> <a href='mailto:shashanksingh.dev01@gmail'/>shashanksingh.dev01@gmail.com </p>

      </div>
      
    </div>
  )
}

export default Contact
