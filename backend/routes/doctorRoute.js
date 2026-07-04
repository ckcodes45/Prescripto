import express from 'express'
import {login, allAppointments, cancelAppointment, allDoctors, changeAvailability, completeAppointment, dashboard, profile, updateProfile} from '../controllers/doctorController.js'
import authDoctor from '../middlewares/authDoctor.js'

const doctorRouter = express.Router();

doctorRouter.post("/login", login)
doctorRouter.post("/cancel-appointment", authDoctor, cancelAppointment)
doctorRouter.get("/appointments", authDoctor, allAppointments)
doctorRouter.get("/list", allDoctors)
doctorRouter.post("/change-availability", authDoctor, changeAvailability)
doctorRouter.post("/complete-appointment", authDoctor, completeAppointment)
doctorRouter.get("/dashboard", authDoctor, dashboard)
doctorRouter.get("/profile", authDoctor, profile)
doctorRouter.post("/update-profile", authDoctor, updateProfile)

export default doctorRouter