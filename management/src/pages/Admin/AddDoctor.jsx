import React, {useContext, useState} from 'react'
import {assets} from '../../assets/assets'
import {toast} from 'react-toastify'
import axios from 'axios'
import {AdminContext} from '../../context/AdminContext'
import {AppContext} from '../../context/AppContext'

const AddDoctor = () => {

    const {backendUrl} = useContext(AppContext)
    const {aToken} = useContext(AdminContext)

    const [docImg, setDocImg] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [experience, setExperience] = useState('')
    const [fees, setFees] = useState('')
    const [about, setAbout] = useState('')
    const [speciality, setSpeciality] = useState('General Physician')
    const [degree, setDegree] = useState('')
    const [address, setAddress] = useState('')

    const onSubmitHandler = async (event) => {
        event.preventDefault()
        try {
            if(!docImg) return toast.error('Image not selected')
            const formData = new FormData();
            formData.append('image', docImg)
            formData.append('name', name)
            formData.append('email', email)
            formData.append('password', password)
            formData.append('experience', experience)
            formData.append('fees', Number(fees))
            formData.append('about', about)
            formData.append('speciality', speciality)
            formData.append('degree', degree)
            formData.append('address', address)
            const {data} = await axios.post(backendUrl + '/api/admin/add-doctor', formData, {headers: {aToken}})
            if(data.success) {
                toast.success(data.message)
                setDocImg(false)
                setName('')
                setPassword('')
                setEmail('')
                setAddress('')
                setDegree('')
                setAbout('')
                setFees('')
                setExperience('')
            } 
            else toast.error(data.message)
        } 
        catch(error) {
            toast.error(error.message)
            console.log(error)
        }
    }

    return (
        <form onSubmit={onSubmitHandler} className='m-5 w-full'>
            <p className='mb-3 text-lg font-medium'>Add Doctor</p>
            <div className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
                <div className='flex items-center gap-4 mb-8 text-gray-500'>
                    <label htmlFor="doc-img">
                        <img src={docImg ? URL.createObjectURL(docImg) : assets.upload_area} alt="" className='w-16 bg-gray-100 rounded-full cursor-pointer'/>
                    </label>
                    <input onChange={(e) => setDocImg(e.target.files[0])} type='file' id='doc-img' hidden/>
                    <p>Upload <br/> Picture</p>
                </div>
                <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                    <div className='w-full lg:flex-1 flex flex-col gap-4'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Name</p>
                            <input onChange={e => setName(e.target.value)} value={name} type='text' placeholder='Name' required className='border rounded px-3 py-2'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Email</p>
                            <input onChange={e => setEmail(e.target.value)} value={email} type='email' placeholder='Email' required className='border rounded px-3 py-2'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Password</p>
                            <input onChange={e => setPassword(e.target.value)} value={password} type='password' placeholder='Password' required className='border rounded px-3 py-2'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Experience</p>
                            <input onChange={e => setExperience(e.target.value)} value={experience} type='text' placeholder='e.g. 5 Years' required className='border rounded px-3 py-2'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Fees</p>
                            <div className='flex items-center border rounded overflow-hidden'>
                                <span className='px-3 py-2 bg-gray-50 border-r text-gray-600 font-medium'>₹</span>
                                <input onChange={e => setFees(e.target.value)} value={fees} type='text' inputMode='numeric' pattern="[0-9]*" placeholder='e.g. 500' required className='flex-1 px-3 py-2 outline-none'/>
                            </div>
                        </div>
                    </div>
                    <div className='w-full lg:flex-1 flex flex-col gap-4'>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Speciality</p>
                            <select onChange={e => setSpeciality(e.target.value)} value={speciality} className='border rounded px-2 py-2'>
                                <option value="General Physician">General Physician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Pediatrician">Pediatrician</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                            </select>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Degree</p>
                            <input onChange={e => setDegree(e.target.value)} value={degree} type='text' placeholder='Degree' required className='border rounded px-3 py-2'/>
                        </div>
                        <div className='flex-1 flex flex-col gap-1'>
                            <p>Address</p>
                            <textarea onChange={(e)=>setAddress(e.target.value)} value={address} placeholder='Write Here' rows={4} className='border rounded px-3 py-2'/>
                        </div>
                    </div>
                </div>
                <div>
                    <p className='mt-4 mb-2'>About Doctor</p>
                    <textarea onChange={e => setAbout(e.target.value)} value={about} placeholder='Write Here' rows={5} className='w-full px-4 pt-2 border rounded'/>
                </div>
                <button type='submit' className='bg-primary px-10 py-3 mt-4 text-white rounded-full'>Add Doctor</button>
            </div>
        </form>
    )

}

export default AddDoctor