import React, {useState, useContext} from 'react'
import axios from 'axios'
import {toast} from 'react-toastify'
import {AppContext} from '../context/AppContext'

const ReviewModal = ({appointment, onClose, onSubmitted}) => {

    const {backendUrl, token} = useContext(AppContext)

    const [rating, setRating] = useState(0)
    const [hovered, setHovered] = useState(0)
    const [comment, setComment] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if(rating === 0) return toast.warning("Please select a star rating")
        if(comment.trim().length < 4) return toast.warning("Please write atleast 4 characters")
        setLoading(true)
        try {
            const {data} = await axios.post(backendUrl + '/api/user/submit-review', {appointmentId: appointment._id, rating, comment}, {headers: {token}})
            if(data.success) {
                toast.success("Review submitted")
                onSubmitted(appointment._id)
                onClose()
            } 
            else toast.error(data.message)
        } 
        catch(error) {
            toast.error(error.message)
        }
        setLoading(false)
    }

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4'>
            <div className='bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fadeSlideUp'>
                <div className='flex items-center justify-between mb-5'>
                    <div>
                        <h2 className='text-xl font-semibold text-gray-800'>Write A Review</h2>
                        <p className='text-sm text-gray-500 mt-0.5'>for <span className='text-primary font-medium'>{appointment.doctor?.name}</span></p>
                    </div>
                    <button onClick={onClose} className='w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all'>✕</button>
                </div>
                <div className='flex items-center gap-3 bg-[#f4f6ff] rounded-xl px-4 py-3 mb-5'>
                    <img src={appointment.doctor?.image} alt="" className='w-12 h-12 rounded-full object-cover bg-primary/20'/>
                    <div>
                        <p className='text-sm font-medium text-gray-700'>{appointment.doctor?.name}</p>
                        <p className='text-xs text-gray-500'>{appointment.doctor?.speciality}</p>
                    </div>
                </div>
                <div className='mb-5'>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Your Rating</p>
                    <div className='flex gap-2'>
                        {[1, 2, 3, 4, 5].map(star => (
                            <button key={star} onMouseEnter={() => setHovered(star)} onMouseLeave={() => setHovered(0)} onClick={() => setRating(star)} className='text-3xl transition-transform hover:scale-110 focus:outline-none'>
                                <span className={(hovered || rating) >= star ? 'text-yellow-400' : 'text-gray-200'}>★</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className='mb-6'>
                    <p className='text-sm font-medium text-gray-700 mb-2'>Your Review</p>
                    <textarea onChange={e => setComment(e.target.value)} value={comment} placeholder='Share your experience...' rows={6} className='w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 resize-none focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-gray-400'/>
                </div>
                <div className='flex gap-3'>
                    <button onClick={onClose} className='flex-1 py-2.5 rounded-full border border-gray-200 text-gray-600 text-sm hover:bg-gray-50 transition-all'>Cancel</button>
                    <button onClick={handleSubmit} disabled={loading} className='flex-1 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed'>{loading ? 'Submitting...' : 'Submit Review'}</button>
                </div>
            </div>
        </div>
    )

}

export default ReviewModal