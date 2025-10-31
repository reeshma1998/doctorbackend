// const appointments=require("../model/doctorappoinment")
const appointments=require("../model/doctorappoinment")
const doctors =require("../model/doctormodel")
const users=require("../model/usermodel")
exports.createappoinmentcontroller=async(req,res)=>{
    console.log("inside createappoinmentcontroller");
    const {doctorId,doctoremail,date,timeSlot,status}=req.body
    const userId=req.userId
    console.log(doctorId,doctoremail,date,timeSlot);
    
    try{
        const selDate = new Date(date);
    const today = new Date();
    console.log("se",selDate);
    console.log("today",today);
    
    
    today.setHours(0, 0, 0);
    if (selDate < today) {
      return res.status(402).json({ message: 'Cannot book past date' });
    }
    const doctor= await doctors.findOne({email:doctoremail});
    console.log("doc",doctor);
    
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    const maxTokens = doctor.tokens
    console.log("maxt",maxTokens);
    

    const existing = await appointments.find({ doctoremail, date });
    console.log("ex",existing);
    
    if (existing.length >= maxTokens) {
      return res.status(400).json( 'No more slots available for this doctor on that date' );
    }
    const bookedTokens = existing.map(a => a.tokenNumber);
    const allTokens = Array.from({ length: maxTokens }, (_, i) => i + 1);
    const availableTokens = allTokens.filter(t => !bookedTokens.includes(t));
    const nextToken = availableTokens[0];
    console.log("tttt",nextToken);
    
// console.log("boo",bookedTokens);
// console.log("alltokens",allTokens);
// console.log("avail",availableTokens);



    const newappointment = new appointments({doctorId,doctoremail,userId,date,timeSlot,tokenNumber: nextToken});

    await newappointment.save();
console.log(newappointment);

    res.status(200).json({message:"Appointment booked successfully" ,data:newappointment})
     }

   catch(err){
        console.log(err.message);
        res.status(401).json(err.message)
        
    }
    
}
// only one doctors details
exports.getAllappointmentsController=async(req,res)=>{
   console.log("inside getAllappointmentsController");
       const userId=req.userId

   try{
    // login id 
    const doctor =await users.find({_id:userId})
    const allappointments=await appointments.find({doctoremail:doctor[0].email}).populate('doctorId userId').sort({date: -1 }) 

    res.status(200).json({allappointments})
   }
   catch(err){
    res.status(401).json(err.message)
   }
   
}
exports.updateappointmentStatus=async(req,res)=>{
  try{
          const appointmentId = req.params.id;
    const updatedAppointment = await appointments.findByIdAndUpdate({_id:appointmentId},{ status:"Confirmed" },{ new: true } );
    if(updatedAppointment){
      res.status(200).json(updatedAppointment)
    }
    else{
      res.status(404).json({ message: 'Appointment not found' }) 
    }
  }
  catch(err){
    res.status(401).json(err)
  }


}

exports.getAppoinmentById = async (req, res) => {
  try {
    const appointmentId = req.params.id;

    const appoinment = await appointments.findById(appointmentId).populate('userId doctorId') 


    if (!appoinment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.status(200).json({appoinment });
  } catch (error) {
    console.error("err", error);
    res.status(401).json({ error: "Failed to get appointment" });
  }
};
exports.getadmindatacontroller=async(req,res)=>{
   console.log("inside getallrecipecontroller");
   try{
    const allappointments=await appointments.find().populate('userId doctorId').sort({date: -1 })  

    res.status(200).json(allappointments)
   }
   catch(err){
    res.status(401).json(err)
   }
   
}
// one user details
exports.getpatientappointmentController=async(req,res)=>{
   console.log("inside getAllappointmentsController");
       const userId=req.userId

   try{
    // login id 
    const allappointments=await appointments.find({ userId }).populate('doctorId userId').sort({date: -1 }) 

    res.status(200).json({allappointments})
   }
   catch(err){
    res.status(401).json(err.message)
   }
   
}
