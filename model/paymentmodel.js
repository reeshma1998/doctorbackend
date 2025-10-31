const mongoose=require("mongoose")

const paymentschema=new mongoose.Schema({
  userId:{
    type:String,
    ref:"users",
    required:true
   },
    appoinmentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"appointments",
        required:true
    },
    razorpayOrderId: String,
  razorpayPaymentId: String,
  // razorpaySignature: String,
  amount: Number,
  status: {
    type: String,
    enum: ['success','pending', 'failed','created','paid'],
    default: 'paid'
  }
  

})
module.exports=mongoose.model("payments",paymentschema)