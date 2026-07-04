import React, {useContext, useEffect, useState} from "react"
import {AppContext} from "../context/AppContext"
import axios from "axios"
import {toast} from "react-toastify"
import {assets} from "../assets/assets"

const MyProfile = () => {

  const {token, backendUrl, userData, setUserData, loadUserProfileData} = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
    try {
      if(!userData.phone || userData.phone.trim() === '' || userData.phone === '0000000000') return toast.error("Phone number is mandatory")
      const formData = new FormData()
      formData.append("name", userData.name)
      formData.append("phone", userData.phone)
      formData.append("address", userData.address)
      formData.append("gender", userData.gender)
      formData.append("dob", userData.dob)
      image && formData.append("image", image)
      const {data} = await axios.post(backendUrl + "/api/user/update-profile", formData, {headers: {token}})
      if(data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } 
      else toast.error(data.message)
    } 
    catch(error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return userData ? (
    <div className="max-w-lg flex flex-col gap-2 text-sm pt-5">
      {isEdit ? 
        <label htmlFor='image'>
          <div className="inline-block relative cursor-pointer">
            <img src={image ? URL.createObjectURL(image) : userData.image} alt="" className="w-36 rounded opacity-75"/>
            <img src={image ? "" : assets.upload_icon} alt="" className="w-10 absolute bottom-12 right-12"/>
          </div>
          <input onChange={(e) => setImage(e.target.files[0])} type='file' id='image' hidden/>
        </label>
      : 
        <img src={userData.image} alt="" className="w-36 rounded" />
      }
      {isEdit ? 
        <input onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value}))} value={userData.name} type='text' className="bg-gray-50 text-3xl font-medium max-w-60"/>
      : 
        <p className="font-medium text-3xl text-[#262626] mt-4">{userData.name}</p>
      }
      <hr className="bg-[#ADADAD] h-[1px] border-none"/>
      <div>
        <p className="text-gray-600 underline mt-3">CONTACT INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-[#363636]">
          <p className="font-medium">Email :</p>
          <p className="text-blue-500">{userData.email}</p>
          <p className="font-medium">Phone :</p>
          {isEdit ? 
            <input onChange={(e) => setUserData((prev) => ({ ...prev, phone: e.target.value}))} value={userData.phone} type="text" className="bg-gray-50 max-w-52"/>
          : 
            <p className="text-blue-500">{userData.phone}</p>
          }
          <p className="font-medium">Address :</p>
          {isEdit ? 
            <textarea onChange={(e) => setUserData((prev) => ({...prev,address: e.target.value}))} value={userData.address === 'Not Selected' ? '' : userData.address} placeholder="Address" rows={4} className="bg-gray-50 border rounded p-2"/>
          : 
            <p className="text-gray-500 whitespace-pre-line">{userData.address}</p>
          }
        </div>
      </div>
      <div>
        <p className="text-[#797979] underline mt-3">BASIC INFORMATION</p>
        <div className="grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-gray-600">
          <p className="font-medium">Gender :</p>
          {isEdit ? 
            <input onChange={(e) => setUserData((prev) => ({ ...prev, gender: e.target.value}))} value={userData.gender === 'Not Selected' ? '' : userData.gender} type='text' placeholder='Gender' autoComplete='off' className="max-w-28 bg-gray-50 border rounded px-2 py-1"/>
          : 
            <p className="text-gray-500">{userData.gender}</p>
          }
          <p className="font-medium">DOB :</p>
          {isEdit ? 
            <input onChange={(e) => setUserData((prev) => ({ ...prev, dob: e.target.value }))} value={userData.dob === 'Not Selected' ? '' : userData.dob} type='date' className="max-w-28 bg-gray-50"/>
          : 
            <p className="text-gray-500">{userData.dob}</p>
          }
        </div>
      </div>
      <div className="mt-10">
        {isEdit ? 
          <button onClick={updateUserProfileData} className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all">Save</button>
        : 
          <button onClick={() => setIsEdit(true)} className="border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all">Edit</button>
        }
      </div>
    </div> 
  ) 
  : (null)

}

export default MyProfile