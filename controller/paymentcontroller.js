const payments=require("../model/paymentmodel")
const Razorpay=require("razorpay")
const crypto=require('crypto')
const appoinments=require("../model/doctorappoinment")
const { log } = require("console")

exports.createrazorpay=async(req,res)=>{
  

    
    try{
   const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET
});
   const {fees,id} = req.body  
        const userId=req.userId
        const options = {
      amount: fees * 100, // paise
      currency: "INR",
      receipt: `findly_appoinmentfees_${Date.now()}`,
    };

    const order=await razorpay.orders.create(options);
    const paymentdata=new payments({userId,amount:fees,appoinmentId:id,OrderId:order.id,status:"paid"})
    await paymentdata.save();
    res.status(200).json({order,paymentdata})

    
    }
    catch(err){
      console.log(err);
      
        res.status(401).json({error:err.message})
    }
    

}
exports.verifysignaturecontroller=async(req,res)=>{
  console.log("inside the verifysignature");
  try{
          const appoinmentId=req.params.id
       const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body
     const generatedSignature = crypto
     .createHmac('sha256', process.env.RAZORPAY_SECRET)
     .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');
    if(generatedSignature==razorpay_signature){
      const updatestatus=await appoinments.findByIdAndUpdate({_id:appoinmentId},{status:'pending'},{new:true})
      res.status(200).json(updatestatus)

      
    }
  }
  catch(err){
    console.log(err);
    
  }
  
}
exports.getallpaymentsController=async(req,res)=>{
  console.log("insidegetallpaymentController");
  try{
         const paymentsdata=await  payments.find()
         res.status(200).json(paymentsdata)
  }
  catch(err){
    res.status(401).json(err)
  }
  

}
