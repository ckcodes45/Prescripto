import express from 'express'
import {login, register, profile, updateProfile, bookAppointment, allAppointments, cancelAppointment, paymentStripe, verifyStripe, submitReview, getReviews} from '../controllers/userController.js'
import upload from '../middlewares/multer.js'
import authUser from '../middlewares/authUser.js'

const userRouter = express.Router()

userRouter.post("/register", register)
userRouter.post("/login", login)
userRouter.get("/get-profile", authUser, profile)
userRouter.post("/update-profile", upload.single('image'), authUser, updateProfile)
userRouter.post("/book-appointment", authUser, bookAppointment)
userRouter.get("/appointments", authUser, allAppointments)
userRouter.post("/cancel-appointment", authUser, cancelAppointment)
userRouter.post("/payment-stripe", authUser, paymentStripe)
userRouter.post("/verify-stripe", authUser, verifyStripe)
userRouter.post("/submit-review", authUser, submitReview)
userRouter.get("/reviews/:docId", getReviews)

export default userRouter