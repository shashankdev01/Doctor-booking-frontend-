import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { useContext } from 'react';



function Doctors() {
  const { speciality } = useParams();
  const [search, setSearch] = React.useState("");
  const [filterDoc, setFilterDoc] = React.useState([]);
  const { doctors } = useContext(AppContext)
  const navigate = useNavigate();

  const applyFilter = () => {
    let filtered = doctors;

    if (speciality) {
      filtered = filtered.filter(
        (doc) => doc.speciality === speciality
      );
    }

    if (search.trim() !== "") {
      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(search.toLowerCase()) ||
          doc.speciality.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilterDoc(filtered);
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality, search])

  return (
    <div>

      <div className=' mt-2 flex flex-col md:flex-row justify-between items-center'>
        <input
          type="text"
          placeholder="enter doctor name or specialty."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border-4 border-red-900 rounded-full w-full sm:w-1/2 md:w-64 mb-2"
        />
        <p className='text-xl font-bold text-center text-gray-700 mb-2'>Browse Doctor's Using Filter & Your Requirment </p>

      </div>
      <hr />


      {/* filter section  */}
      <div className='flex flex-col sm:flex-row items-start gap-10 mt-5 '>

        {/* doctor section  */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full gap-4 gap-y-6'>
          {
          doctors &&  filterDoc.map((doc) => (

              <div
                onClick={() => navigate(`/appointment/${doc._id}`)}
                className=' hover:scale-105 transition-all duration-300 flex flex-col md:gap-1 lg:gap-3 mt-6 bg-red-700 border-4 border-red-900 rounded-lg p-2 mb-2 cursor-pointer' key={doc._id} >
                <img className=' h-48 w-full border-4 border-red-900 ' src={doc.image} alt={doc.name} />
                <h2 className='text-white text-sm'>{doc.name}</h2>
                <p className='text-white text-sm'>Specialty: {doc.speciality}</p>
                <p className='hidden sm:block text-white text-sm'>Experience: {doc.experience} years</p>
                <p className='hidden sm:block text-white text-sm'>Rating: {doc.rating} / 5</p>
              </div>

            ))
          }
        </div>
      </div>

    </div>
  )

}

export default Doctors
