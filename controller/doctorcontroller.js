const doctors=require("../model/doctormodel")

exports.addDoctorscontroller=async(req,res)=>{
    console.log("inside adddoctorcontroller");
    
         const userId=req.userId
    console.log(userId);
    console.log("reqbodyy",req.body);
    const{doctorname,specialty,email,experiance,contact,fees,timeslot,tokens}=req.body
      const doctorimg=req.file?.filename;
    console.log("timeslot",timeslot);
    try{
        const existingdoctor=await doctors.findOne({email})
        if(existingdoctor){
           return res.status(406).json("doctor already added");
        }
        else{
            const newdoctor=new doctors({doctorname,specialty,email,experiance,contact,fees,timeslot,doctorimg,tokens})
            await newdoctor.save()
            res.status(200).json(newdoctor)

        }

    }
    
    
    
    catch(err){
        console.log(err);
        res.status(401).json(err)
        
    }
    // res.status(200).json({message:"success",userId,doctorimg})
    
}
exports.Homedoctorcontroller=async(req,res)=>{
    console.log("inside the homedoctorcontroller");
    try{
        const homedoctors=await doctors.find().limit(3)
        res.status(200).json(homedoctors)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}
exports.getalldoctors=async(req,res)=>{
    console.log("inside the alldoctors");
  const {search}=req.query
  console.log(search);
  
    try{
        const getdoctors=await doctors.find({specialty:{$regex:search,$options:"i"}})
        res.status(200).json(getdoctors)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}
exports.getonedoctorcontroller=async(req,res)=>{
    console.log("getoneuserscontroller");
    const userId=req.userid
    try{
          const onedoctors=await doctors.find({userId})
          console.log("bbnvbvv",onedoctors);
          
          res.status(200).json(onedoctors)
    }
    catch(err){
        res.status(401).json(err)
        console.log(err);
        
    }
    

}
exports.updatedoctorController=async(req,res)=>{
    console.log("inside the updatedoctorcontroller");
    const {id}=req.params
    const {doctorname,specialty,email,experiance,contact,fees,timeslot,doctorimg,tokens}=req.body
    const uploadImage=req.file?req.file.filename:doctorimg
    const userId=req.userId
    console.log("gfdf",userId,uploadImage,req.body,id);
    
    try{
        const updatedoctor=await doctors.findByIdAndUpdate({_id:id},{doctorname,specialty,email,experiance,contact,fees,timeslot,tokens,doctorimg:uploadImage,userId},{new:true})
        await updatedoctor.save()
        res.status(200).json(updatedoctor)
    }
    catch(err){
        res.status(401).json(err)
    }

}
exports.deletedoctorcontroller=async(req,res)=>{
    console.log("inside the deleteprojectcontroller");
    const {id}=req.params
    try{
        const deletedoctor=await doctors.findByIdAndDelete({_id:id})
        res.status(200).json(deletedoctor)

    }
    catch(err){
        res.status(401).json(err)
    }

}

