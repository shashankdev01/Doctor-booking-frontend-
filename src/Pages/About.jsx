import React from 'react'
import about from '../assets/psychologist.jpg'
function About() {
  return (
    <div className=" w-full h-[300px] sm:h-[400px] md:h-[400px] lg:h-[80vh]  bg-cover bg-center relative rounded-lg  " style={{ backgroundImage: `url(${about})` }}>
      <h1 className='text-xl sm:text-1xl md:text-2xl lg:text-3xl font-bold text-red-900'>About 🩺S</h1>
      <div className=' mt-4 text-wrap text-red-950 lg:text-xl md:text-sm ms:text-sm text-xs p-'>
        <p className='p-2' >Doctor Dekho is a smart and reliable healthcare appointment platform designed to make finding and booking doctors simple, fast, and stress-free. Our mission is to connect patients with trusted medical professionals in just a few clicks.</p>
        <p className='p-2'>We understand that healthcare should be accessible and convenient. That’s why Doctor Dekho allows users to search doctors by specialty, view available time slots, and book appointments online without long waiting times.</p>
        <p className='p-2'>Our platform focuses on:</p>
        <div className='p-2'>
          <ul>
            <li className='p-1'>✔️ Easy doctor discovery</li>
            <li className='p-1'>✔️ Transparent availability</li>
            <li className='p-1'>✔️ Secure appointment bookin</li>
            <li className='p-1'>✔️ Smooth and user-friendly experience</li>
          </ul>
        </div>
        <p className='p-1'>At Doctor Dekho, we aim to bridge the gap between patients and healthcare providers by using technology to deliver better, faster, and more reliable medical access.</p>
        <p className='p-1 '>Your health, our priority. 💙</p>
      </div>

    </div>
  )
}

export default About
