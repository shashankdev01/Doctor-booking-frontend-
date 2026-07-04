import React from 'react'
import general from '../assets/GeneralPhysician.jpg';
import cardio from '../assets/cardiologist.jpg';
import dermato from '../assets/dermalogist.jpg';
import pedriatic from '../assets/pediatrician.jpg';
import ortho from '../assets/ortopedist.jpg';
import gyne from '../assets/gynecology.jpg';
import neuro from '../assets/neurologist.jpg';
import psych from '../assets/psychologist.jpg';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { useContext } from 'react';

 

function SpecialityMenu() {
  const {specialties} = useContext(AppContext)

  return (
    <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-gray-800 '>
       <h1 className='text-4xl font-bold text-red-900'>Find By Speciality</h1>
       <p className='sm:w-1/2 text-center text-2xl'>“Explore our trusted doctors and easily book your appointment in just a few clicks!”</p>
         <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 '>
            {specialties.map((specialty,index) => (
                <Link to={`/doctors/${specialty.name}`} key={index}>
                <div key={specialty.id} className='hover:scale-105   border-4 border-red-900 flex flex-col items-center bg-red-700 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer'>
                    <img src={specialty.image} alt={specialty.name} className='w-16 h-16 mb-2 border-4 border-red-900'/>
                    <h3 className='text-lg text-white  font-semibold'>{specialty.name}</h3>
                    <p className='text-sm text-white text-center mt-2'>{specialty.description}</p>
                </div>
                </Link>
            ))}
         </div>
    </div>
  )
}

export default SpecialityMenu
