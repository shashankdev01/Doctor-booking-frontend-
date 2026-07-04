import { createContext, useEffect, useState } from 'react';
 
import { specialties } from '..//assets/assest.js';
import axios from 'axios';
import {toast} from 'react-toastify';
import logo from '../assets/title-logo.svg';
import React from 'react'
export const AppContext = createContext()


const AppContextProvider = (props)=> {
    const [doctors, setDoctors] = useState([])
    
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [token ,setToken] = useState(localStorage.getItem('token')? localStorage.getItem('token') : false);


    const [userData, setUserData] = useState(false)

      const getAllDoctors = async () => {
        try {

            const {data} = await axios.get(backendUrl + '/api/doctor/get-doctors')
           if(data.success) {
                setDoctors(data.doctorList);
                 
           } else {
                toast.error(error.message)
           }  
         } catch (error) {
            console.log(error);
                toast.error(error.message)
        }
    }

    // function too get the user profile data in frontend 

    const loadUserData = async () => {
        try {
           const {data} = await axios.get(backendUrl + '/api/user/userProfile',{headers:{token}}) 
           if(data.success) {
            setUserData(data.userData)
           } else {
             toast.error(error.message)
           }
        } catch (error) {
             console.log(error)
            toast.error(error.message)
        }
    }
 

    const value = {
        doctors,getAllDoctors,
         
        specialties,
        logo,token,
        setToken,backendUrl,
        userData,setUserData,loadUserData
    }

    
   useEffect(() => {
        getAllDoctors()
    },[])
  
    useEffect(() => {
        if(token) {
            loadUserData()
        } else {
            setUserData(false)
        }
    }, [token])
    

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider;
 