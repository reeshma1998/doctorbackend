const users=require("../model/usermodel")
const doctors=require("../model/doctormodel")
const jwt=require("jsonwebtoken")
const bcrypt=require('bcrypt')
 exports.registerController=async(req,res)=>{
    console.log("inside registercontroller");
    const {username,email,role,password,contact}=req.body
    console.log(username,email,role,password,contact);
    if(role=="doctor"){
         const existinguser=await doctors.findOne({email})
         if(existinguser){
            const hashedPassword=await bcrypt.hash(password,10)
            const newuser=new users({username,email,role,password:hashedPassword,contact})
         await newuser.save()
         
            res.status(200).json(newuser)
         }
         else{
            res.status(401).json("Not added doctor")
         }
    }
     else{
      try{
         const existinguser=await users.findOne({email})
         if(existinguser){
            res.status(406).json("User already registered")
         }
         else{
            const hashedPassword=await bcrypt.hash(password,10)
          const newuser=new users({username,email,role,password:hashedPassword,contact})
          await newuser.save()
         res.status(200).json(newuser)
         }
         
     } 
     catch(err){
      console.log("jbhvg",err);
      
        res.status(401).json(err.message)
     }   
     }

    
}
// login
exports.logincontroller=async(req,res)=>{
   console.log("inside the login");
   const {email,password}=req.body
   try{
      const existinguser=await users.findOne({email})
      if(existinguser){
         const comparedPassword=await bcrypt.compare(password,existinguser.password)
         if(comparedPassword){
            const token=jwt.sign({userId:existinguser._id},process.env.JWT_PASSWORD)
         res.status(200).json({user:existinguser,token})
         }
         else{
                    res.status(404).json("Invald password")
 
         }
      }
      else{
         res.status(405).json("Invalid email")
      }
      

   }
   catch(err){
      res.status(401).json(err)

   }
   

}
exports.profileUpdatecontroller=async(req,res)=>{
    console.log("inside the profileupdatecontroller");
         const userId=req.userId
         console.log("trdrs",userId);
          const {username,email,password,role,contact, profilepic}=req.body
         const uploadImage=req.file?req.file.filename:profilepic
         // console.log(req.file.filename);
         // res.status(200).json({data:req.file.filename,message:"success",body:req.body})
         
  
    try{
     const updatedUser=await users.findByIdAndUpdate({_id:userId},{username,email,password,role,contact,profilepic:uploadImage},{new:true})
    //  await updatedUser.save()
    await updatedUser.save()
     console.log(updatedUser)
     
     res.status(200).json(updatedUser)
    }
    catch(err){
      res.status(401).json(err)
      
    }

    
}