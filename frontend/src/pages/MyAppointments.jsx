import React, {useContext, useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {AppContext} from '../context/AppContext'
import axios from 'axios'
import {toast} from 'react-toastify'
import ReviewModal from '../components/ReviewModal'

const MyAppointments = () => {

    const {backendUrl, token} = useContext(AppContext)
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [reviewedIds, setReviewedIds] = useState(new Set())   
    const [activeReview, setActiveReview] = useState(null)  

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1]) - 1] + " " + dateArray[2]
    }

    const getUserAppointments = async () => {
        try {
            const {data} = await axios.get(backendUrl + '/api/user/appointments', {headers: {token}})
            setAppointments(data.appointments.reverse())
        } 
        catch(error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const fetchReviewedAppointments = async (appts) => {
        try {
            const completedAppts = appts.filter(a => a.isCompleted)
            if(!completedAppts.length) return
            const uniqueDocIds = [...new Set(completedAppts.map(a => a.docId))]
            const reviewed = new Set()
            await Promise.all(uniqueDocIds.map(async (docId) => {
                const {data} = await axios.get(backendUrl + `/api/user/reviews/${docId}`)
                if(data.success) {
                    data.reviews.forEach(r => {
                        if(completedAppts.find(a => a._id === r.appointmentId)) reviewed.add(r.appointmentId)
                    })
                }
            }))
            setReviewedIds(reviewed)
        }
        catch(error) {
            console.log(error)
        }
    }

    const cancelAppointment = async (appointmentId) => {
        try {
            const {data} = await axios.post(backendUrl + '/api/user/cancel-appointment', {appointmentId}, {headers: {token}})
            if(data.success) {
                toast.success(data.message)
                getUserAppointments()
            } 
            else toast.error(data.message)
        } 
        catch(error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const appointmentStripe = async (appointmentId) => {
        try {
            const {data} = await axios.post(backendUrl + '/api/user/payment-stripe', {appointmentId}, {headers: {token}})
            if(data.success) window.location.href = data.session_url
            else toast.error(data.message)
        } 
        catch(error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const handleReviewSubmitted = (appointmentId) => {
        setReviewedIds(prev => new Set([...prev, appointmentId]))
    }

    useEffect(() => {
        if(token) getUserAppointments()
    }, [token])

    useEffect(() => {
        if(appointments.length) fetchReviewedAppointments(appointments)
    }, [appointments])

    return (
        <div>
            <p className='pb-3 mt-12 text-lg font-medium text-gray-600 border-b'>My Appointments</p>
            <div>
                {appointments.filter(item => item.doctor).map((item, index) => (
                    <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b'>
                        <div>
                            <img src={item.doctor?.image} alt="" className='w-36 bg-[#EAEFFF]'/>
                        </div>
                        <div className='flex-1 text-sm text-[#5E5E5E]'>
                            <p className='text-[#262626] text-base font-semibold'>{item.doctor?.name}</p>
                            <p>{item.doctor?.speciality}</p>
                            <p className='text-[#464646] font-medium mt-1'>Address :</p>
                            <p className=''>{item.doctor?.address}</p>
                            <p className=' mt-1'><span className='text-sm text-[#3C3C3C] font-medium'>Date & Time : </span>{slotDateFormat(item.slotDate)} |  {item.slotTime}</p>
                        </div>
                        <div className='flex flex-col gap-2 justify-end text-sm text-center'>
                            {!item.isCancelled && item.payment && !item.isCompleted &&
                                <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500 cursor-default'>Paid</button>
                            }
                            {!item.isCancelled && !item.payment && !item.isCompleted &&
                                <button onClick={() => cancelAppointment(item._id)} className='text-[#696969] sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel Appointment</button>
                            }
                            {item.isCancelled && !item.isCompleted &&
                                <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500 cursor-default'>Appointment Cancelled</button>
                            }
                            {item.isCompleted && !reviewedIds.has(item._id) && (
                                <button onClick={() => setActiveReview(item)} className='sm:min-w-48 py-2 border border-primary rounded text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5'>Add A Review</button>
                            )}
                            {item.isCompleted && reviewedIds.has(item._id) && (
                                <button className='sm:min-w-48 py-2 border border-gray-300 rounded text-gray-400 cursor-default flex items-center justify-center gap-1.5'>Review Submitted</button>
                            )}
                            {item.isCompleted && !item.isCancelled && !reviewedIds.has(item._id) && (
                                <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500 cursor-default'>Completed</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {activeReview && 
                <ReviewModal appointment={activeReview} onClose={() => setActiveReview(null)} onSubmitted={handleReviewSubmitted}/>
            }
        </div>
    )
    
}

export default MyAppointments