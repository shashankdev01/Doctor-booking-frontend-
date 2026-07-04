import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { CgProfile } from "react-icons/cg";
import { useContext } from 'react';
import { FiMenu } from "react-icons/fi";
import { IoMdClose } from "react-icons/io";
 

function Navbar() {
  const { logo } = useContext(AppContext)
  const Navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const {token, setToken, userData} = useContext(AppContext);
  const handleLogout = () => {
    setToken(false);
    localStorage.removeItem('token');
    Navigate('/login');
  }

  return (

    <nav className='py-4'>
      <div className='flex justify-between items-center text-sm border-4  border-red-900  rounded-full '>
        <NavLink to='/'><img alt='logo' src={logo} className='m-2 w-10 h-10 cursor-pointer hover:scale-105 transition-all duration-300' /></NavLink>

        <ul className='hidden md:flex  items-start text-red-800 gap-6 font-medium text-sm'>
          <NavLink to='/'  >
            <li className='p-1 hover:scale-105 transition-all duration-300 md:text-xl '>Home</li>

          </NavLink>
          <NavLink to='/doctors' >
            <li className='p-1 hover:scale-105 transition-all duration-300 md:text-xl'>All Doctor</li>
          </NavLink>
          <NavLink to='/about' >
            <li className='p-1 hover:scale-105 transition-all duration-300 md:text-xl '>About</li>
          </NavLink>
          <NavLink to='/contact' >
            <li className='p-1 hover:scale-105 transition-all duration-300 md:text-xl '>Contact</li>
          </NavLink>
       
        </ul>
         {
           !token && (<a href='https://spectacular-narwhal-ee9f2f.netlify.app/'  className='text-red-800 hover:text-white font-bold m-2 border rounded-full border-red-900 p-2 hover:bg-red-800 hidden sm:block'
              >Admin</a>
        )}
        <div className='flex flex-row items-center'>
          {
            token && userData ?
              <div className='mx-6   flex items-center cursor-pointer border rounded-full border-red-900 p-1 group relative '>
               
                <img  className='h-[30px] w-[30px] rounded-full shadow-md object-cover' src={userData.image}/>
                <div className='absolute top-0 right-0 pt-20 text-base font-medium text-gray-800 z-20 hidden group-hover:block'>
                  <div className='min-w-48 border bg-red-700 border-red-900 p-4 rounded-lg '>
                    <p onClick={() => Navigate('/my-profile')} className='text-white cursor-pointer p-1 hover:scale-105 transition-all duration-300'>My Profile</p>
                    <p onClick={() => Navigate('/my-appointment')} className='text-white cursor-pointer p-1 hover:scale-105 transition-all duration-300'>My Appointment</p>
                    <p onClick={handleLogout} className='text-white cursor-pointer p-1 hover:scale-105 transition-all duration-300'>Logout</p>
                  </div>
                </div>
              </div> : <button className='text-red-800 hover:text-white font-bold m-2 border rounded-full border-red-900 p-2 hover:bg-red-800 hidden sm:block'
                onClick={() => Navigate('/login')}
              >Create Account</button> 
          }
           
          <button onClick={() => setShowMenu(true)} className='w-6 md:hidden mr-2'>
            <FiMenu className='block md:hidden text-2xl text-red-900' />
          </button>
         
          {/* ------mobile navbar ------- */}
          <div className={` ${showMenu ? 'fixed w-full h-screen sm:block ' : 'h-0 w-0 hidden'} right-0 top-0 bg-white z-50 transition-all duration-300 overflow-hidden   p-4 `}>
           <div className='border-4 border-red-900 h-full  rounded-lg p-2'>
             <div className='flex justify-between'>
              <img className='h-[30px]' src={logo} alt='logo'/>
              <button onClick={() => setShowMenu(false)}><IoMdClose className='text-red-900 text-2xl font-bold' /></button>
              
            </div>
             <hr className='border-1 border-red-900 my-4 ' />
            <ul className='flex flex-col items-center gap-4 text-2xl  text-red-900 '>
              <NavLink to="/" onClick={() => setShowMenu(false)}>Home</NavLink>
              <NavLink to='/doctors' onClick={() => setShowMenu(false)}>All Doctor's</NavLink>
              <NavLink to='/about' onClick={() => setShowMenu(false)}>About</NavLink>
              <NavLink to='/contact' onClick={() => setShowMenu(false)}>Contact</NavLink>
            </ul>
             <p onClick={() => setToken(false) || setShowMenu(false)} className='text-red-900 cursor-pointer p-1 hover:scale-105 transition-all duration-300 text-center mt-4 text-2xl mx-24 border-2 border-x-red-900 rounded-full'>Logout</p>
           </div>

              
          </div>

        </div>

      </div>
      <hr className='border-1 border-red-900 my-4 ' />
     
    </nav>


  )
}

export default Navbar
