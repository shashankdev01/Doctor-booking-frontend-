import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FaCalendarAlt, FaClock } from "react-icons/fa";
import { toast } from "react-toastify";
import axios from "axios";

function MyAppointments() {
  const { backendUrl, token } = useContext(AppContext);

  const [appointment, setAppointments] = useState([]);


  const getuserAppointment = async () => {
    try {

      const { data } = await axios.get(backendUrl + '/api/user/my-appointment', { headers: { token } })
      if (data.success) {
        console.log("FIRST APPOINTMENT:", data.appointment[0]);
        setAppointments([...data.appointment].reverse())


        console.log(data.appointment)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  //  cancel the appointment
  const cancelAppointment = async (appointmentId) => {
    try {

      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);

        getuserAppointment();
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      getuserAppointment()
    }
  }, [token])


  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-800">
          My Appointments
        </h1>
        <p className="text-gray-500 mt-2">
          View and manage your upcoming appointments
        </p>
      </div>

      {/* Appointment Cards */}
      <div className="space-y-6">
        {appointment.slice(0, 3).map((item, index) => (
          <div
            key={index}
            className="
            bg-white
            rounded-3xl
            shadow-sm
            hover:shadow-lg
            transition-all
            duration-300
            border
            border-gray-100
            p-6
          "
          >
            <div className="flex flex-col lg:flex-row gap-6 items-center">

              {/* Doctor Image */}
              <img
                src={item.docData.image}
                alt={item.name}
                className="
                  w-28
                  h-28
                  rounded-2xl
                  object-cover
                  bg-gray-100
                "
              />

              {/* Doctor Details */}
              <div className="flex-1">

                <h2 className="text-2xl font-bold text-slate-800">
                  Dr. {item.docData.name}
                </h2>

                <p className="text-red-600 font-medium mt-1">
                  {item.docData.speciality}
                </p>

                <div className="mt-3 text-gray-600">
                  <p>{item.docData.address.lane1}</p>
                  <p>{item.docData.address.lane2}</p>
                </div>
              </div>

              {/* Date Time */}
              <div className="flex flex-col gap-4 min-w-[180px]">

                <div className="flex items-center gap-3">
                  <div className="bg-red-50 p-3 rounded-xl">
                    <FaCalendarAlt className="text-red-600" />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm"> date</p>
                    <p className="font-semibold">
                      {item.slotDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-3 rounded-xl">
                    <FaClock className="text-blue-600" />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">Time</p>
                    <p className="font-semibold">
                      {item.slotTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 min-w-[180px]">
              {
                item.cancelled ? '' : <button
                  className="
                    bg-red-700
                    hover:bg-red-800
                    text-white
                    py-3
                    rounded-xl
                    font-medium
                    transition
                  "
                >
                  Pay Fee
                </button>
              }
                

                {item.cancelled ? (
                      <button
                        disabled
                        className="bg-red-100 text-red-700 py-3 rounded-xl"
                      >
                        Appointment Cancelled
                      </button>
                    ) : (
                      <button
                        onClick={() => cancelAppointment(item._id)}
                        className="border border-red-700 text-red-700 py-3 rounded-xl"
                      >
                        Cancel
                      </button>
                    )}

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyAppointments;