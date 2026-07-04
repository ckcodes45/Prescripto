import React, {useContext, useEffect, useState} from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import {AppContext} from '../context/AppContext'
import {assets} from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import {toast} from 'react-toastify'

const StarDisplay = ({rating, size = 'text-base'}) => (
    <span className={`${size} tracking-tight`}>{[1, 2, 3, 4, 5].map(s => (<span key={s} className={s <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-200'}>★</span>))}</span>
)

const Appointment = () => {

    const {docId} = useParams()
    const navigate = useNavigate()
    const {doctors, currency, backendUrl, token, getDoctorsData} = useContext(AppContext)

    const [docInfo, setDocInfo] = useState(false)
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')
    const [reviews, setReviews] = useState([])
    const [avgRating, setAvgRating] = useState(0)
    const [totalReviews, setTotalReviews] = useState(0)

    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

    const fetchDocInfo = () => {
        const docInfo = doctors.find((doc) => doc._id === docId)
        setDocInfo(docInfo)
    }

    const fetchReviews = async () => {
        try {
            const {data} = await axios.get(backendUrl + `/api/user/reviews/${docId}`)
            if(data.success) {
                setReviews(data.reviews)
                setAvgRating(data.avgRating)
                setTotalReviews(data.totalReviews)
            }
        }
        catch(error) {
            console.log(error)
        }
    }

    const getAvailableSlots = () => {
        setDocSlots([])
        let today = new Date()
        let daysAdded = 0
        let i = 0
        while(daysAdded < 7) {
            let current = new Date(today)
            current.setDate(today.getDate() + i)
            i++
            if(current.getDay() === 0) continue
            daysAdded++
            let endTime = new Date()
            endTime.setDate(today.getDate() + (i - 1))
            endTime.setHours(21, 0, 0, 0)
            if(today.getDate() === current.getDate() && today.getMonth() === current.getMonth() && today.getFullYear() === current.getFullYear()) {
                current.setHours(current.getHours() > 10 ? current.getHours() + 1 : 10)
                current.setMinutes(current.getMinutes() > 30 ? 30 : 0)
            }
            else {
                current.setHours(10)
                current.setMinutes(0)
            }
            let timeSlots = [];
            while(current < endTime) {
                let formattedTime = current.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
                let day = current.getDate()
                let month = current.getMonth() + 1
                let year = current.getFullYear()
                const slot = day + "_" + month + "_" + year
                const slotTime = formattedTime
                const isSlotAvailable = docInfo.slots_booked[slot] && docInfo.slots_booked[slot].includes(slotTime) ? false : true
                if(isSlotAvailable) {
                    timeSlots.push({
                        datetime: new Date(current),
                        time: formattedTime
                    })
                }
                current.setMinutes(current.getMinutes() + 30);
            }
            setDocSlots(prev => ([...prev, timeSlots]))
        }
    }

    const bookAppointment = async () => {
        if(!token) {
            toast.warning('Login to book appointment')
            return navigate('/login')
        }
        if(!slotTime) return toast.warning('Please select a time slot')
        const date = docSlots[slotIndex][0].datetime
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()
        const slotDate = day + "_" + month + "_" + year
        try {
            const {data} = await axios.post(backendUrl + '/api/user/book-appointment', {docId, slotDate, slotTime}, {headers: {token}})
            if(data.success) {
                const payRes = await axios.post(backendUrl + '/api/user/payment-stripe', {appointmentId: data.appointmentId}, {headers: {token}})
                if(payRes.data.success) window.location.href = payRes.data.session_url
                else toast.error(payRes.data.message)
            }
            else toast.error(data.message)
        }
        catch(error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    const formatDate = (timestamp) => {
        const d = new Date(timestamp)
        return d.toLocaleDateString('en-US', {day: 'numeric', month: 'short', year: 'numeric'})
    }

    useEffect(() => {
        if(doctors.length > 0) fetchDocInfo()
    }, [doctors, docId])

    useEffect(() => {
        if(docInfo) {
            getAvailableSlots()
            fetchReviews()
        }
    }, [docInfo])

    return docInfo ? (
        <div>
            <div className='flex flex-col sm:flex-row gap-4'>
                <div>
                    <img src={docInfo.image} alt="" className='bg-primary w-full sm:max-w-72 rounded-lg'/>
                </div>
                <div className='flex-1 border border-[#ADADAD] rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
                    <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>{docInfo.name} <img src={assets.verified_icon} alt="" className='w-5'/></p>
                    <div className='flex items-center gap-2 mt-1 text-gray-600'>
                        <p>{docInfo.degree} - {docInfo.speciality}</p>
                        <button className='py-0.5 px-2 border text-xs rounded-full'>{parseInt(docInfo.experience)} Years</button>
                    </div>
                    {totalReviews > 0 && 
                        <div className='flex items-center gap-2 mt-2'>
                            <StarDisplay rating={avgRating} size='text-lg'/>
                            <span className='text-sm text-gray-400'>({totalReviews} {totalReviews === 1 ? 'review' : 'reviews'})</span>
                        </div>
                    }
                    <div>
                        <p className='flex items-center gap-1 text-sm font-medium text-[#262626] mt-3'>Address : </p>
                        <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{docInfo.address}</p>
                    </div>
                    <div>
                        <p src={assets.info_icon} alt="" className='flex items-center gap-1 text-sm font-medium text-[#262626] mt-3'>About <img className='w-3'/></p>
                        <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{docInfo.about}</p>
                    </div>
                    <p className='text-gray-600 font-medium mt-4'>Appointment Fee : <span className='text-gray-800'>{currency}{docInfo.fees}</span></p>
                </div>
            </div>
            <div className='sm:ml-72 sm:pl-4 mt-8 font-medium text-[#565656]'>
                <p>Booking Slots</p>
                {!token ? 
                    <div className='mt-6 flex flex-col items-center justify-center gap-4 border border-dashed border-primary/40 rounded-2xl py-10 px-6 bg-[#f4f6ff]'>
                        <div className='text-center'>
                            <p className='text-gray-700 font-semibold text-base'>Login required to book</p>
                            <p className='text-gray-400 text-sm mt-1'>Please sign in to select a slot and book your appointment</p>
                        </div>
                        <button onClick={() => { navigate('/login'); scrollTo(0, 0) }} className='bg-primary text-white text-sm font-medium px-8 py-2.5 rounded-full hover:bg-primary/90 transition-all duration-300'>Login to Book</button>
                    </div>
                : 
                    <div>
                        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
                            {docSlots.length && docSlots.map((item, index) => (
                                <div key={index} onClick={() => setSlotIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-amber-500 text-white shadow-md' : 'border border-[#DDDDDD]'}`}>
                                    <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                    <p>{item[0] && item[0].datetime.getDate()}</p>
                                </div>
                            ))}
                        </div>
                        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
                            {docSlots.length && docSlots[slotIndex].map((item, index) => (
                                <p key={index} onClick={() => setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-amber-500 text-white shadow-md' : 'text-[#949494] border border-[#B4B4B4]'}`}>{item.time.toLowerCase()}</p>
                            ))}
                        </div>
                        <button onClick={bookAppointment} className='bg-primary text-white text-sm font-light px-20 py-3 rounded-full my-6'>Book Appointment</button>
                    </div>
                }
            </div>
            <div className='mt-12 mb-6'>
                <div className='flex items-center justify-between mb-6'>
                    <div>
                        <h3 className='text-xl font-semibold text-gray-800'>Reviews</h3>
                        {totalReviews > 0 ? 
                            <p className='text-sm text-gray-500 mt-0.5'>{totalReviews} verified {totalReviews === 1 ? 'review' : 'reviews'}</p>
                        :   <p className='text-sm text-gray-400 mt-0.5'>No reviews yet</p>
                        }
                    </div>
                    {totalReviews > 0 && 
                        <div className='flex flex-col items-center bg-[#f4f6ff] rounded-2xl px-6 py-3'>
                            <span className='text-4xl font-bold text-primary'>{avgRating}</span>
                            <StarDisplay rating={avgRating} size='text-xl'/>
                            <span className='text-xs text-gray-500 mt-1'>out of 5</span>
                        </div>
                    }
                </div>
                {totalReviews > 0 && 
                    <div className='mb-6 max-w-xs'>
                        {[5, 4, 3, 2, 1].map(star => {
                            const count = reviews.filter(r => r.rating === star).length
                            const pct = totalReviews ? Math.round((count / totalReviews) * 100) : 0
                            return (
                                <div key={star} className='flex items-center gap-2 mb-1.5'>
                                    <span className='text-xs text-gray-500 w-3'>{star}</span>
                                    <span className='text-yellow-400 text-xs'>★</span>
                                    <div className='flex-1 bg-gray-100 rounded-full h-2 overflow-hidden'>
                                        <div className='bg-yellow-400 h-2 rounded-full transition-all duration-500' style={{ width: `${pct}%` }}/>
                                    </div>
                                    <span className='text-xs text-gray-400 w-6'>{count}</span>
                                </div>
                            )
                        })}
                    </div>
                }
                <div className='grid gap-4'>
                    {reviews.map((review, index) => (
                        <div key={index} className='border border-gray-100 rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition-shadow'>
                            <div className='flex items-start gap-3'>
                                <div className='w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex-shrink-0 flex items-center justify-center'>
                                    {review.userImage ? 
                                        <img src={review.userImage} alt='' className='w-full h-full object-cover'/>
                                    :   <span className='text-primary font-semibold text-sm'>{review.userName?.charAt(0).toUpperCase()}</span>
                                    }
                                </div>
                                <div className='flex-1 min-w-0'>
                                    <div className='flex items-center justify-between flex-wrap gap-1'>
                                        <p className='font-medium text-gray-800 text-sm'>{review.userName}</p>
                                        <p className='text-xs text-gray-400'>{formatDate(review.date)}</p>
                                    </div>
                                    <StarDisplay rating={review.rating} size='text-sm'/>
                                    <p className='text-sm text-gray-600 mt-2 leading-relaxed'>{review.comment}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {reviews.length === 0 && 
                    <div className='text-center py-12 bg-gray-50 rounded-2xl'>
                        <p className='text-4xl mb-3'>⭐</p>
                        <p className='text-gray-500 font-medium'>No reviews yet</p>
                        <p className='text-gray-400 text-sm mt-1'>Reviews appear here after completed appointments</p>
                    </div>
                }
            </div>
            <RelatedDoctors speciality={docInfo.speciality} docId={docId}/>
        </div>
    ) 
    :   (null)
    
}

export default Appointment