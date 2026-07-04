import React, {useContext, useEffect} from 'react'
import {useNavigate, useSearchParams} from 'react-router-dom'
import {AppContext} from '../context/AppContext'
import axios from 'axios'
import {toast} from 'react-toastify'

const VerifyStripe = () => {

    const [searchParams] = useSearchParams()
    const success = searchParams.get('success')
    const appointmentId = searchParams.get('appointmentId')
    const {backendUrl, token} = useContext(AppContext)
    const navigate = useNavigate()

    const verifyPayment = async () => {
        try {
            if(!token) return navigate('/')
            const {data} = await axios.post(backendUrl + '/api/user/verify-stripe', {success, appointmentId}, {headers: {token}})
            if(data.success) toast.success("Payment successful")
            else toast.error("Payment failed")
        } 
        catch(error) {
            console.log(error)
            toast.error(error.message)
        } 
        finally {
            navigate('/my-appointments')
        }
    }

    useEffect(() => {
        verifyPayment()
    }, [token])

    return (
        <div className='min-h-[60vh] flex flex-col items-center justify-center'>
            <div className='text-center'>
                <div className='w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
                <p className='text-gray-600 font-medium'>Verifying your payment, please wait...</p>
            </div>
        </div>
    )
    
}

export default VerifyStripe