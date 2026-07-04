import React, { useState } from 'react'
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaEdit,
} from "react-icons/fa";
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import upload from '..//assets/profile.png'
import { toast } from 'react-toastify';
import axios from 'axios';
function MyProfile() {

  const { userData, setUserData, backendUrl, token, loadUserData } = useContext(AppContext);
  const [image, setImage] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
 const updateUserProfile = async () => {
  try {

    const formData = new FormData();

    formData.append('name', userData.name);
    formData.append('phone', userData.phone);
    formData.append('address', JSON.stringify(userData.address));
    formData.append('gender', userData.gender);
    formData.append('date', userData.date);

    if (image) {
      formData.append('image', image);
    }

    const { data } = await axios.post(
      backendUrl + '/api/user/update-profile',
      formData,
      {
        headers: { token }
      }
    );

    if (data.success) {
      toast.success(data.message);
      await loadUserData();
      setIsEdit(false);
      setImage(false);
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    console.log(error);
    toast.error(error.response?.data?.message || error.message);
  }
};

  return userData && (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="h-32 bg-gradient-to-r from-red-900 to-red-700 relative">

          <div className="absolute left-1/2 -translate-x-1/2 top-12">
            {isEdit ?
              <label htmlFor='image'>
                <div className='relative inline-block cursor-pointer'>
                  <img className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover opacity-75" src={image ? URL.createObjectURL(image) : userData.image} alt="" />
                  <img className='w-24 h-24 rounded-full border-4 border-white shadow-md object-cover absolute bottom-0' src={image ? '' : upload} alt="" />
                </div>
                <input onChange={(e) => { setImage(e.target.files[0]) }} type="file" id="image" className='hidden' />
              </label>

              : <img
                src={userData.image}
                alt=""
                className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
              />
            }

          </div>
        </div>

        {/* Body */}
        <div className="pt-16 px-6 pb-6">

          {/* Name */}
          <div className="text-center">
            {isEdit ? <h1 className="text-xl font-bold text-gray-800"><span><input className='text-center' onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} value={userData.name} placeholder='enter user name' /></span></h1> : <h1 className="text-3xl font-bold text-gray-800">
              {userData.name}
            </h1>
            }
            {
              isEdit ? <span className='className="inline-block mt-2 px-4 py-1 bg-red-100 text-red-900 rounded-full text-sm font-medium"'>Gender: <select className='' onChange={e => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
                <option value='male'>male</option>
                <option value='female'>female</option>
                <option value='other'>other</option>
              </select></span> : <span className="inline-block mt-2 px-4 py-1 bg-red-100 text-red-900 rounded-full text-sm font-medium">
                {userData.gender}
              </span>
            }
            {
              isEdit ? <h1 className="text-xs font-bold text-gray-800 mt-1"> DOB: <input className="text-xs font-bold text-gray-800" value={userData.date} type='date' onChange={(e) => setUserData(prev => ({ ...prev, date: e.target.value }))} /></h1> : <h1 className="text-xs font-bold text-gray-800 mt-1"> {userData.date}</h1>
            }

          </div>

          {/* Information */}
          <div className="grid md:grid-cols-2 gap-5 mt-8">

            {/* Contact */}
            <div className="border rounded-xl p-4 shadow-sm">

              <h2 className="text-lg font-semibold text-red-900 mb-4">
                Contact Information
              </h2>

              <div className="space-y-4">

                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-red-900" />

                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="font-medium">
                      {userData.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-red-900" />

                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    {isEdit ? <p className="font-medium">
                      <span><input placeholder='+0123456789' onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} value={userData.phone} /></span>
                    </p> : <p className="font-medium">
                      {userData.phone}
                    </p>}

                  </div>
                </div>

              </div>
            </div>

            {/* Address */}
            <div className="border rounded-xl p-4 shadow-sm">



              <h2 className="text-lg font-semibold text-red-900 mb-4">
                Address
              </h2>

              <div className="space-y-4">

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-red-900 mt-1" />

                  <div>
                    <p className="text-xs text-gray-500">Line 1</p>
                    {isEdit ? <p className="font-medium">
                      <span><input onChange={e =>
                        setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value, } }))} value={userData.address.line1} placeholder='address line 1' /></span>
                    </p> : <p className="font-medium">
                      {userData.address.line1}
                    </p>}

                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-red-900 mt-1" />

                  <div>
                    <p className="text-xs text-gray-500">Line 2</p>
                    {isEdit ? <p className="font-medium">
                      <span><input onChange={e =>
                        setUserData(prev => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            line2: e.target.value,
                          }
                        }))
                      } value={userData.address.line2} placeholder='address line 2' /></span>
                    </p> : <p className="font-medium">
                      {userData.address.line2}
                    </p>}
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Edit Button */}
          {isEdit ?
            <button onClick={updateUserProfile} className=' mt-6 w-full bg-red-900 hover:bg-red-800 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-all'>

              save
            </button>
            : <button onClick={() => setIsEdit(true)} className='mt-6 w-full bg-red-900 hover:bg-red-800 text-white py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-all '>
              <FaEdit />
              Edit Profile
            </button>
          }


        </div>
      </div>
    </div>


  )
}

export default MyProfile
