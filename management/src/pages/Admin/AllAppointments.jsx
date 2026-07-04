import React, {useEffect} from 'react'
import {assets} from '../../assets/assets'
import {useContext} from 'react'
import {AdminContext} from '../../context/AdminContext'
import {AppContext} from '../../context/AppContext'

const AllAppointments = () => {

  const {aToken, appointments, cancelAppointment, getAllAppointments} = useContext(AdminContext)
  const {slotDateFormat, calculateAge, currency} = useContext(AppContext)

  useEffect(() => {
    if(aToken) getAllAppointments()
  }, [aToken])

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>Appointments</p>
      <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_2fr_3fr_3fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>S.No.</p>
          <p>Patient</p>
          <p>Phone</p>
          <p>Doctor</p>
          <p>Date & Time</p>
          <p>Action</p>
        </div>
        {appointments.filter(item => item.doctor && item.user).map((item, index) => (
          <div key={index} className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_2fr_3fr_3fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'>
            <p className='max-sm:hidden'>{index + 1}</p>
            <div className='flex items-center gap-2'>
              <img src={item.user?.image} alt="" className='w-8 rounded-full'/> 
              <p>{item.user?.name}</p>
            </div>
            <p className='text-sm'>{item.user?.phone}</p>
            <div className='flex items-center gap-2'>
              <img src={item.doctor?.image} alt="" className='w-8 rounded-full bg-gray-200'/> 
              <p>{item.doctor?.name}</p>
            </div>
            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            {item.isCancelled ? <p className='text-red-400 text-xs font-medium'>Cancelled</p> : item.isCompleted ? <p className='text-green-500 text-xs font-medium'>Completed</p> : <img src={assets.cancel_icon} alt="" onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer'/>}
          </div>
        ))}
      </div>
    </div>
  )

}

export default AllAppointments