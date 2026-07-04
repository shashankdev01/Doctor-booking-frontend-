import React, { useContext, useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { MdVerified } from "react-icons/md";
import { FaExclamation } from "react-icons/fa";
import RelatedDoctor from '../component/RelatedDoctor';
import { toast } from 'react-toastify';
import axios from 'axios';


function Appointment() {
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
  const { logo, backendUrl, token, getAllDoctors } = useContext(AppContext)
  const { docId } = useParams();
  const { doctors } = useContext(AppContext);
  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("")
  const navigate = useNavigate()
  const fetchDoctor = async () => {
    const doctor = doctors.find(doc => doc._id === docId);
    setDocInfo(doctor);
     
  };

  // function to handle slot selsction 
  const getAvailableSlots = () => {
    let today = new Date();
    let newSlots = [];


    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      // Set end time (9:00 PM)
      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      // If today → start from next valid slot
      if (i === 0) {
        let currentHour = today.getHours();
        let currentMinutes = today.getMinutes();

        let startHour = currentHour >= 10 ? currentHour + 1 : 10;
        let startMinutes = currentMinutes > 30 ? 30 : 0;

        currentDate.setHours(startHour, startMinutes, 0, 0);
      } else {
        // Other days start at 10:00 AM
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate()
        let month = currentDate.getMonth()+1
        let year = currentDate.getFullYear()

        const slotDate = day + "_" + month + "_" + year
        const slotTime = formattedTime
        const isSlotAvailable =
  !docInfo?.slots_booked?.[slotDate]?.includes(slotTime);
        if(isSlotAvailable) {
              timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
        });
        }

      

        // Increase by 30 mins
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      newSlots.push(timeSlots);
    }

    // ✅ Update state only once
    setDocSlots(newSlots);

    // ✅ Reset selected slot safely
    setSlotIndex(0);
    setSlotTime("");
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn('log in to bookk appointment')
      return navigate('/logIn')
    }
    try {
      const date = docSlots[slotIndex][0].datetime
      let day = date.getDate()
      let month = date.getMonth() + 1
      let year = date.getFullYear()
      const slotDate = day + "_" + month + "_" + year
      console.log(slotDate)
      if (!slotTime) {
        toast.error("Please select a time slot")
        return
      }
      
      const { data } = await axios.post(
        backendUrl + '/api/user/book-appointment',
        { docId, slotDate, slotTime },
        { headers: { token } }
      )

      
      if (data.success) {
        toast.success(data.message)
        getAllDoctors()
        navigate('/my-appointment')
      }
      else {
        toast.error(data.message)
      }
    } catch (error) {
  console.log("ERROR:", error);
  console.log("RESPONSE:", error.response);
  console.log("DATA:", error.response?.data);

  toast.error(
    error.response?.data?.message || error.message
  );
}
  }

  useEffect(() => {
    fetchDoctor()
  }, [doctors, docId]);
  useEffect(() => {
    getAvailableSlots()
  }, [docInfo])

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots])

  return docInfo && (
    <div className=''>
      <div className='flex flex-col md:flex-col lg:flex-row gap-8 items-center   '>

        <div className=' w-full border-4 border-red-900 p-4 rounded-lg bg-red-700 '>
          <p className='text-xl md:text-2xl font-bold  flex items-center text-white p-1'>   {docInfo.name} <MdVerified className='text-white m-2' /></p>
          <div className='flex flex-row items-center gap-4'>
            <p className='font-bold text-xl text-white  p-1'>MBBS. {docInfo.specialty}</p>
            <button className='text-white text-xs md:text-sm border-red-900 border-2  whitespace-nowrap p-2  rounded-full px-6 md:px-2'>{docInfo.experience} years</button>
          </div>

          <p className='text-xl text-white   p-1 flex items-center'>About <FaExclamation className='text-white m-2' /> </p>
          <p className='text-wrap text-white  text-sm p-1'>{docInfo.about}</p>
          <div className='flex flex-row items-center gap-2'>
            <p className='text-white  font-bold  p-2'>Appointment Fee:  </p>
            <p className='text-white'>${docInfo.fees}</p>
          </div>

        </div>
        <div className='md:h-68 lg:w-1/3'>
          <img className='lg:h-62  md:h-64 h-60 w-full border-4 border-red-900 rounded-lg hidden md:hidden lg:block ' src={docInfo.image} />
        </div>
      </div>
      <div className='hidden md:hidden lg:block'>
        <div className='mt-4 border-2 border-red-900 rounded-lg p-2 flex flex-row items-center justify-between  '>
          <img className='h-8 w-8 hidden md:block ' src={logo} alt='logo' />
          <p className='text-center text-xl font-bold text-red-900 hidden md:block'> Book your doctor's by choosing Time and Date with your own  </p>
          <img className='h-8 w-8 hidden md:block' src={logo} alt='logo' />
        </div>
        <p className='mt-4 text-red-900 font-bold text-2xl'>Book Your Slot's</p>
      </div>

      {/* BOOKING SLOTS  */}
      {/* date slots */}
      <div className='flex justify-center gap-1 flex-shrink-0 scrollbar-hide md:gap-3 items-center overflow-x-auto w-3/2 md:w-full mt-4 '>
        {docSlots.length && docSlots.map((item, index) => (
          <div onClick={() => setSlotIndex(index)} className={`${slotIndex === index ? 'bg-red-700 text-white' : ' '} text-center px-0 md:px-5 p-1 md:py-2 rounded-full items-center cursor-pointer text-red-900 border-2 border-y-red-900`} key={index}>
            <p className='text-center text-xs md:text-sm'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}  /{item[0] && item[0].datetime.getDate()}</p>
          </div>
        ))}
      </div>
      {/*time slots   */}
      <div className='flex gap-2 md:gap-3 items-center w-full overflow-x-auto scrollbar-hide mt-4 px-2 '>
        {docSlots.length && docSlots[slotIndex]?.map((item, index) => (
          <p onClick={() => setSlotTime(item.time)} className={`${item.time === slotTime ? 'bg-red-700 text-white' : 'text-red-900  '}   flex-shrink-0
        min-w-[75px] md:min-w-[90px]
        text-center
        px-3 py-2
        rounded-full
        cursor-pointer
        border border-y-red-900
        text-xs md:text-sm`} key={index}>{item.time.toLowerCase()}</p>
        ))}
      </div>
      {/* appointment button */}
      <div className='flex justify-center'>
        <button onClick={bookAppointment} className='border-2  border-red-900 text-red-900 hover:text-white hover:bg-red-700 p-2 rounded-full font-bold text-sm mt-8'>Book an Apoointment</button>

      </div>

      {/* related doctor's component  */}
      <RelatedDoctor docId={docId} specialty={docInfo.specialty} />
    </div>
  )
}

export default Appointment
