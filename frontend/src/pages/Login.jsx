import React, {useContext, useEffect, useState} from 'react'
import {AppContext} from '../context/AppContext'
import axios from 'axios'
import {toast} from 'react-toastify'
import {useNavigate} from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()
  const {backendUrl, token, setToken} = useContext(AppContext)

  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if(state === 'Sign Up') {
      const {data} = await axios.post(backendUrl + '/api/user/register', {name, email, password, phone})
      if(data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
      } 
      else toast.error(data.message)
    } 
    else {
      const {data} = await axios.post(backendUrl + '/api/user/login', {email, password})
      if(data.success) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
      } 
      else toast.error(data.message)
    }
  }

  useEffect(() => {
    if(token) navigate('/')
  }, [token])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</p>
        <p>Please {state === 'Sign Up' ? 'sign up' : 'log in'} to book an appointment</p>
        {state === 'Sign Up' ? 
          <div className='w-full'>
            <p>Full Name</p>
            <input onChange={(e) => setName(e.target.value)} value={name} type='text' required className='border border-[#DADADA] rounded w-full p-2 mt-1'/>
          </div> 
        : null
        }
        <div className='w-full'>
          <p>Email</p>
          <input onChange={(e) => setEmail(e.target.value)} value={email} type='email' required className='border border-[#DADADA] rounded w-full p-2 mt-1'/>
        </div>
        {state === 'Sign Up' ? 
          <div className='w-full'>
            <p>Phone Number</p>
            <input onChange={(e) => setPhone(e.target.value)} value={phone} type='text' required className='border border-[#DADADA] rounded w-full p-2 mt-1'/>
          </div> 
        : null
        }
        <div className='w-full'>
          <p>Password</p>
          <input onChange={(e) => setPassword(e.target.value)} value={password} type='password' required className='border border-[#DADADA] rounded w-full p-2 mt-1'/>
        </div>
        <button className='bg-primary text-white w-full py-2 my-2 rounded-md text-base'>{state === 'Sign Up' ? 'Create Account' : 'Login'}</button>
        {state === 'Sign Up' ? 
          <p>Already have an account ? <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer'>Click here</span></p> 
        : 
          <p>Create a new account ? <span onClick={() => setState('Sign Up')} className='text-primary underline cursor-pointer'>Click here</span></p>
        }
      </div>
    </form>
  )

}

export default Login