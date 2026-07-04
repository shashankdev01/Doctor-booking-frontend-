 import React from 'react'
 import { Routes, Route } from 'react-router-dom'
 import Home from './Pages/Home.jsx'
 import About from './Pages/About.jsx'
 import Contact from './Pages/Contact.jsx'
 import Doctors from './Pages/Doctors.jsx'
 import Navbar from './component/Navbar.jsx'
 import MyProfile from './Pages/MyProfile.jsx'
 import MyAppointments from './Pages/MyAppointments.jsx'
 import Appointment from './Pages/Appointment.jsx'
 import SignUp from './Pages/SignUp.jsx'
 import Foother from './component/Foother.jsx'
 import { ToastContainer, toast } from 'react-toastify';
 import 'react-toastify/dist/ReactToastify.css';
 
 function App() {
   return (
     <div className='mx-4 sm:mx-[10%] '>
      <ToastContainer />
      <Navbar/>
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/contact' element={<Contact />}/>
      <Route path='/doctors' element={<Doctors />}/>
      <Route path='/doctors/:speciality' element={<Doctors />}/>
      <Route path='/my-profile' element={<MyProfile />}/>
      <Route path='/my-appointment' element={<MyAppointments />}/>
      <Route path='/appointment/:docId' element={<Appointment/>}/>
      <Route path='/login' element={<SignUp />}/>
      </Routes>
      <Foother />
      </div>
   )
 }
 
 export default App
 