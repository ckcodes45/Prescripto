import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import doctorModel from "../models/doctorModel.js"
import appointmentModel from "../models/appointmentModel.js"

const login = async (req, res) => {
    try {
        const {email, password} = req.body
        const doctor = await doctorModel.findOne({email})
        if(!doctor) return res.json({success: false, message: "Doctor does not exist"})
        const isMatch = await bcrypt.compare(password, doctor.password)
        if(isMatch) {
            const token = jwt.sign({id: doctor._id}, process.env.JWT_SECRET)
            res.json({success: true, token})
        } 
        else res.json({success: false, message: "Invalid credentials"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const allAppointments = async (req, res) => {
    try {
        const {docId} = req.body
        const appointments = await appointmentModel.find({docId})
        res.json({success: true, appointments})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const cancelAppointment = async (req, res) => {
    try {
        const {docId, appointmentId} = req.body
        const appointment = await appointmentModel.findById(appointmentId)
        if(appointment && appointment.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, {isCancelled: true})
            return res.json({success: true, message: "Appointment cancelled"})
        }
        res.json({success: false, message: "Not authorized"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const completeAppointment = async (req, res) => {
    try {
        const {docId, appointmentId} = req.body
        const appointment = await appointmentModel.findById(appointmentId)
        if(appointment && appointment.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, {isCompleted: true})
            return res.json({success: true, message: "Appointment completed"})
        }
        res.json({success: false, message: "Not authorized"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select(["-password", "-email"])
        res.json({success: true, doctors})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const changeAvailability = async (req, res) => {
    try {
        const {docId} = req.body
        const doctor = await doctorModel.findById(docId).select("isAvailable")
        await doctorModel.findByIdAndUpdate(docId, {isAvailable: !doctor.isAvailable})
        res.json({success: true, message: "Availability updated"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const profile = async (req, res) => {
    try {
        const {docId} = req.body
        const doctor = await doctorModel.findById(docId).select("-password")
        res.json({success: true, doctor})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}
 
const updateProfile = async (req, res) => {
    try {
        const {docId, fees, address, isAvailable} = req.body
        await doctorModel.findByIdAndUpdate(docId, {fees, address, isAvailable})
        res.json({success: true, message: "Profile updated"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const dashboard = async (req, res) => {
    try {
        const {docId} = req.body
        const appointments = await appointmentModel.find({docId})
        let earnings = 0
        appointments.map((item) => {
            if(item.isCompleted) earnings += item.amount
        })
        let patients = []
        appointments.map((item) => {
            if(!patients.includes(item.userId)) patients.push(item.userId)
        })
        const dashData = {
            earnings,
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse()
        }
        res.json({success: true, dashData})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export {
    login,
    allAppointments,
    cancelAppointment,
    allDoctors,
    changeAvailability,
    completeAppointment,
    dashboard,
    profile,
    updateProfile
}