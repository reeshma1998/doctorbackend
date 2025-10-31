const mongoose=require("mongoose")
 
const appointmentSchema=new mongoose.Schema({
    doctorId: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'doctors', 
    required: true },
    doctoremail:{
      type:String,
      required:true
    },
    userId: {
    type: mongoose.Schema.Types.ObjectId,
     required: true, 
     ref: 'users' },
    date: { 
    type: String, 
    required: true },
    timeSlot: { 
    type: String, 
    required: true },
    tokenNumber: { 
    type: Number, 
    required: true },
    status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Failure','Created'],
    default: 'Created'
  }
   
  
})
appointmentSchema.index({ doctorId: 1, date: 1, tokenNumber: 1 }, { unique: true });
module.exports = mongoose.model('appointments', appointmentSchema);