import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema({
    doctorId: {type: String, required: true},
    userId: {type: String, required: true},
    appointmentId: {type: String, required: true, unique: true}, 
    userName: {type: String, required: true},
    userImage: {type: String, default: ''},
    rating: {type: Number, required: true, min: 1, max: 5},
    comment: {type: String, required: true},
    date: {type: Number, required: true}
})

const reviewModel = mongoose.models.reviews || mongoose.model("reviews", reviewSchema)
export default reviewModel