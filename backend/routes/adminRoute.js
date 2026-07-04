import express from 'express'
import {login, allAppointments, cancelAppointment, addDoctor, allDoctors, dashboard} from '../controllers/adminController.js'
import {changeAvailability} from '../controllers/doctorController.js'
import authAdmin from '../middlewares/authAdmin.js'
import upload from '../middlewares/multer.js'

const adminRouter = express.Router()

adminRouter.post("/login", login)
adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor)
adminRouter.get("/appointments", authAdmin, allAppointments)
adminRouter.post("/cancel-appointment", authAdmin, cancelAppointment)
adminRouter.get("/all-doctors", authAdmin, allDoctors)
adminRouter.post("/change-availability", authAdmin, changeAvailability)
adminRouter.get("/dashboard", authAdmin, dashboard)

export default adminRouter