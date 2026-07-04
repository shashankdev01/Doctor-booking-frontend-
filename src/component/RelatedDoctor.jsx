import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom';

function RelatedDoctor({specialty, docId}) {
    const nevigate = useNavigate();

    const {doctors} = useContext(AppContext);
    const [relDoc, setRelDoc] = useState([]);

    useEffect(() => {
        if(doctors.length > 0 && specialty) {
                const related = doctors.filter( (doc) =>doc.specialty ===  specialty && doc._id !== docId);
            setRelDoc(related);
        }

    },[ specialty, doctors, docId]);
    

  return (
      <div className='items-center  flex flex-col  text-gray-800 mt-8'>
      <h1 className='text-4xl text-center font-semibold '>Related Doctor's</h1>
      <p className='text-2xl font-semibold sm:w-1/2 text-center'>simply browse through our exclusive list of trusted doctor's </p>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl '>
          {
        relDoc.slice(0,3).map((doc )=>(
             
          <div  onClick={()=>{nevigate(`/appointment/${doc._id}`),scrollTo(0,0)}} className= ' hover:scale-105 transition-all duration-300 flex flex-col md:gap-1 lg:gap-3 mt-6 bg-red-700 border-4 border-red-900 rounded-lg p-2 mb-2 cursor-pointer' key={doc._id} >
            <img className=' h-48 w-full border-4 border-red-900  ' src={doc.image} alt={doc.name} />
            <h2 className='text-white font-bold'>{doc.name}</h2>
            <p className='text-white font-bold'>Specialty: {doc.specialty}</p>
            <p className='hidden sm:block text-white font-bold'>Experience: {doc.experience} years</p>
            <p className='hidden sm:block text-white font-bold'>Rating: {doc.rating} / 5</p>
          </div>
          
        ))
      }
      </div>
      <button onClick={()=>{ nevigate('/doctors'); scrollTo(0,0)}}  className='p-2 border-4 border-red-900 rounded-full m-8 cursor-pointer hover:bg-white px-8 text-white hover:text-red-900 hover:font-bold bg-red-700 '>see more</button>
    </div>
  )
}

export default RelatedDoctor
