import React from 'react'
import {useContext, useEffect} from 'react'
import {DoctorContext} from '../../context/DoctorContext'
import {AppContext} from '../../context/AppContext'
import {assets} from '../../assets/assets'

const DoctorAppointments = () => {

  const {dToken, appointments, getAppointments, cancelAppointment, completeAppointment} = useContext(DoctorContext)
  const {slotDateFormat, calculateAge, currency} = useContext(AppContext)

  useEffect(() => {
    if(dToken) getAppointments()
  }, [dToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>Appointments</p>
      <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
        <div className='max-sm:hidden grid grid-cols-[0.5fr_3fr_2fr_3fr_2fr] gap-1 py-3 px-6 border-b'>
          <p>S.No.</p>
          <p>Patient</p>
          <p>Phone</p>
          <p>Date & Time</p>
          <p>Action</p>
        </div>
        {appointments.filter(item => item.user).map((item, index) => (
          <div key={index} className='flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_3fr_2fr_3fr_2fr] gap-1 items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'>
            <p className='max-sm:hidden'>{index + 1}</p>
            <div className='flex items-center gap-2'>
              <img src={item.user?.image} alt="" className='w-8 rounded-full'/> 
              <p>{item.user?.name}</p>
            </div>
            <p className='text-sm'>{item.user?.phone}</p>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            {item.isCancelled ? 
              <p className='text-red-400 text-xs font-medium'>Cancelled</p>
            : item.isCompleted ? 
                <p className='text-green-500 text-xs font-medium'>Completed</p>
              : <div className='flex'>
                  <img src={assets.cancel_icon} alt="" onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer'/>
                  <img src={assets.tick_icon} alt="" onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer'/>
                </div>
            }
          </div>
        ))}
      </div>
    </div>
  )

}

export default DoctorAppointments