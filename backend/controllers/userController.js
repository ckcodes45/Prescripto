import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"
import userModel from "../models/userModel.js"
import doctorModel from "../models/doctorModel.js"
import appointmentModel from "../models/appointmentModel.js"
import reviewModel from "../models/reviewModel.js"
import {v2 as cloudinary} from "cloudinary"
import Stripe from "stripe"
import twilio from "twilio"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

const register = async (req, res) => {
    try {
        const {name, email, password, phone} = req.body;
        if(!name || !email || !password || !phone) return res.json({success: false, message: "Missing details"})
        if(!validator.isEmail(email)) return res.json({success: false, message: "Please enter a valid email"})
        if(password.length < 8) return res.json({success: false, message: "Please enter a strong password"})
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)
        const userData = {
            name,
            email,
            password: hashedPassword,
            phone
        }
        const user = new userModel(userData)
        await user.save()
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
        res.json({success: true, token})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await userModel.findOne({email})
        if(!user) return res.json({success: false, message: "User does not exist"})
        const isMatch = await bcrypt.compare(password, user.password)
        if(isMatch) {
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
            res.json({success: true, token})
        }
        else res.json({success: false, message: "Invalid credentials"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const profile = async (req, res) => {
    try {
        const {userId} = req.body
        const user = await userModel.findById(userId).select("-password")
        res.json({success: true, user})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const updateProfile = async (req, res) => {
    try {
        const {userId, name, phone, address, dob, gender} = req.body
        const imageFile = req.file
        if(!name || !phone || !dob || !gender) return res.json({success: false, message: "Missing details"})
        await userModel.findByIdAndUpdate(userId, {name, phone, address, dob, gender})
        if(imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path, {resource_type: "image"})
            const imageURL = imageUpload.secure_url
            await userModel.findByIdAndUpdate(userId, {image: imageURL})
        }
        res.json({success: true, message: "Profile updated"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const bookAppointment = async (req, res) => {
    try {
        const {userId, docId, slotDate, slotTime} = req.body
        const doctor = await doctorModel.findById(docId).select("-password")
        if(!doctor) return res.json({success: false, message: "Doctor not found"})
        if(!doctor.isAvailable) return res.json({success: false, message: "Doctor not available"})
        let slots_booked = doctor.slots_booked
        if(slots_booked[slotDate]) {
            if(slots_booked[slotDate].includes(slotTime)) return res.json({success: false, message: "Slot not available"})
            else slots_booked[slotDate].push(slotTime)
        } 
        else slots_booked[slotDate] = [slotTime]
        const user = await userModel.findById(userId).select("-password").lean()
        if(!user) return res.json({success: false, message: "User does not exist"})
        const doctorData = doctor.toObject()
        delete doctorData.slots_booked
        const appointmentData = {
            userId,
            docId,
            user,
            doctor: doctorData,
            amount: doctorData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }
        const appointment = new appointmentModel(appointmentData)
        await appointment.save()
        await doctorModel.findByIdAndUpdate(docId, {slots_booked})
        res.json({success: true, message: "Appointment booked", appointmentId: appointment._id})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const cancelAppointment = async (req, res) => {
    try {
        const {userId, appointmentId} = req.body
        const appointment = await appointmentModel.findById(appointmentId)
        if(appointment.userId !== userId) return res.json({success: false, message: "Not authorized"})
        await appointmentModel.findByIdAndUpdate(appointmentId, {isCancelled: true})
        const {docId, slotDate, slotTime} = appointment
        const doctor = await doctorModel.findById(docId)
        let slots_booked = doctor.slots_booked
        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)
        await doctorModel.findByIdAndUpdate(docId, {slots_booked})
        res.json({success: true, message: "Appointment cancelled"})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const allAppointments = async (req, res) => {
    try {
        const {userId} = req.body
        const appointments = await appointmentModel.find({userId})
        res.json({success: true, appointments})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const paymentStripe = async (req, res) => {
    try {
        const {appointmentId} = req.body
        const {origin} = req.headers
        const appointment = await appointmentModel.findById(appointmentId)
        if(!appointment || appointment.cancelled) return res.json({success: false, message: "Appointment not found or cancelled"})
        if(appointment.payment) return res.json({success: false, message: "This appointment has already been paid"})
        const currency = 'inr'
        const line_items = [
            {
                price_data: {
                    currency,
                    product_data: {
                        name: `Appointment with ${appointment.doctor.name}`,
                        description: `${appointment.doctor.speciality} | ${appointment.slotDate.split('_').join('/')} at ${appointment.slotTime}`,
                        images: appointment.doctor.image ? [appointment.doctor.image] : []
                    },
                    unit_amount: Math.round(appointment.amount * 100)
                },
                quantity: 1
            }
        ]
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items,
            mode: 'payment',
            success_url: `${origin}/verify-stripe?success=true&appointmentId=${appointment._id}`,
            cancel_url: `${origin}/verify-stripe?success=false&appointmentId=${appointment._id}`
        })
        res.json({success: true, session_url: session.url})
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const sendSMS = async (phone, docName, slotDate, slotTime) => {
    try {
        if(!phone || phone === 'XXXXXXXXXX' || phone.length < 7) return
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        const dateArr = slotDate.split('_')
        const formattedDate = `${dateArr[0]} ${months[Number(dateArr[1]) - 1]} ${dateArr[2]}`
        const message = `Greetings from Prescripto. Your appointment is confirmed with ${docName} on ${formattedDate} at ${slotTime}.`
        let formattedPhone = phone
        if(!formattedPhone.startsWith('+')) formattedPhone = `+91${formattedPhone}`
        await twilioClient.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: formattedPhone
        })
    } 
    catch(error) {
        console.log("Twilio SMS error:", error.message)
    }
}

const verifyStripe = async (req, res) => {
    try {
        const {appointmentId, success, userId} = req.body
        const appointment = await appointmentModel.findById(appointmentId)
        if(!appointment || appointment.userId !== userId) return res.json({success: false, message: "Not authorized"})
        if(success === "true") {
            await appointmentModel.findByIdAndUpdate(appointmentId, {payment: true})
            await sendSMS(
                appointment.user.phone, 
                appointment.doctor.name, 
                appointment.slotDate, 
                appointment.slotTime
            )
            return res.json({success: true, message: "Payment successful"})
        } 
        else {
            const {docId, slotDate, slotTime} = appointment
            const doctor = await doctorModel.findById(docId)
            if(doctor) {
                let slots_booked = doctor.slots_booked
                if(slots_booked[slotDate]) {
                    slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)
                    await doctorModel.findByIdAndUpdate(docId, {slots_booked})
                }
            }
            await appointmentModel.findByIdAndDelete(appointmentId)
            res.json({success: false, message: "Payment failed, appointment not booked"})
        }
    } 
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const submitReview = async (req, res) => {
    try {
        const {userId, appointmentId, rating, comment} = req.body
        if(!appointmentId || !rating || !comment) return res.json({success: false, message: "Missing details"})
        if(rating < 1 || rating > 5) return res.json({success: false, message: "Rating must be between 1 and 5"})
        const appointment = await appointmentModel.findById(appointmentId)
        if(!appointment) return res.json({success: false, message: "Appointment not found"})
        if(appointment.userId !== userId) return res.json({success: false, message: "Not authorized"})
        if(!appointment.isCompleted) return res.json({success: false, message: "Can only review completed appointments"})
        const existing = await reviewModel.findOne({appointmentId})
        if(existing) return res.json({success: false, message: "You have already reviewed this appointment"})
        const user = await userModel.findById(userId).select("name image")
        const reviewData = {
            doctorId: appointment.docId,
            userId,
            appointmentId,
            userName: user.name,
            userImage: user.image || '',
            rating: Number(rating),
            comment,
            date: Date.now()
        }
        const review = new reviewModel(reviewData)
        await review.save()
        res.json({success: true, message: "Review submitted"})
    }
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

const getReviews = async (req, res) => {
    try {
        const {docId} = req.params
        const reviews = await reviewModel.find({doctorId: docId}).sort({date: -1})
        const avgRating = reviews.length ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0
        res.json({success: true, reviews, avgRating: Number(avgRating), totalReviews: reviews.length})
    }
    catch(error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export {
    login,
    register,
    profile,
    updateProfile,
    bookAppointment,
    allAppointments,
    cancelAppointment,
    paymentStripe,
    verifyStripe,
    submitReview,
    getReviews
}