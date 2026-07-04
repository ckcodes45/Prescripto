import React, {useContext, useEffect, useState} from "react"
import {DoctorContext} from "../../context/DoctorContext"
import {AppContext} from "../../context/AppContext"
import {toast} from "react-toastify"
import axios from "axios"

const DoctorProfile = () => {

  const {dToken, profileData, setProfileData, getProfileData} = useContext(DoctorContext)
  const {currency, backendUrl} = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async () => {
    try {
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        about: profileData.about,
        isAvailable: profileData.isAvailable
      }
      const {data} = await axios.post(backendUrl + "/api/doctor/update-profile", updateData, {headers: {dToken}})
      if(data.success) {
        toast.success(data.message)
        setIsEdit(false);
        getProfileData();
      } 
      else toast.error(data.message)
      setIsEdit(false);
    } 
    catch(error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if(dToken) getProfileData()
  }, [dToken])

  return profileData && (
    <div>
      <div className="flex flex-col gap-4 m-5">
        <div>
          <img src={profileData.image} alt="" className="bg-primary/80 w-full sm:max-w-64 rounded-lg"/>
        </div>
        <div className="flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white">
          <p className="flex items-center gap-2 text-3xl font-medium text-gray-700">{profileData.name}</p>
          <div className="flex items-center gap-2 mt-1 text-gray-600">
            <p>{profileData.degree} - {profileData.speciality}</p>
            <button className="py-0.5 px-2 border text-xs rounded-full">{parseInt(profileData.experience)} Years</button>
          </div>
          <div>
            <p className="flex items-center gap-1 font-medium text-[#262626] mt-3">About :</p>
            <p className="text-gray-600 max-w-[700px] mt-1">{profileData.about}</p>
          </div>
          <p className="text-[#262626] font-medium mt-4">
            Appointment Fee :{" "}
            <span className="text-gray-600">
              {currency}{" "}
              {isEdit ? 
                <input onChange={(e) => setProfileData((prev) => ({...prev, fees: e.target.value}))} value={profileData.fees} type='text' inputMode='numeric' pattern="[0-9]*" className="border rounded outline-primary px-2 w-24"/>
              : 
                profileData.fees
              }
            </span>
          </p>
          <div className="flex gap-2 py-2">
            <p className="font-medium">Address :</p>
            {isEdit ? 
              <textarea onChange={(e) => setProfileData((prev) => ({...prev, address: e.target.value}))} value={profileData.address} rows={4} className="border rounded p-2 text-gray-600"/>
            : 
              <p className="text-gray-600 whitespace-pre-line">{profileData.address}</p>
            }
          </div>
          <div className="flex gap-1 pt-2 font-medium">
            <input onChange={() => isEdit && setProfileData((prev) => ({...prev, isAvailable: !prev.isAvailable}))} type='checkbox' checked={profileData.isAvailable}/>
            <p>Available</p>
          </div>
          {isEdit ?
            <button onClick={updateProfile} className="px-4 py-1 border border-primary text-sm rounded-full mt-5 hover:bg-primary hover:text-white transition-all">Save</button>
          : 
            <button onClick={() => setIsEdit((prev) => !prev)} className="px-4 py-1 border border-primary text-sm rounded-full mt-5 hover:bg-primary hover:text-white transition-all">Edit</button>
          }
        </div>
      </div>
    </div>
  )
  
}

export default DoctorProfile