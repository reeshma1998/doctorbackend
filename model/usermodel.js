const mongoose=require('mongoose')

const userschema=new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
       type:String,
       required:true,
       unique:true
    },
    role: {
        type: String,
        enum: ['user','doctor'], 
        required: true
    },
    password:{
        type:String,
        required:true
    },
    contact: {
    type: String,
    required: true,
    match: /^[0-9]{10,12}$/
    },
    profilepic:{
    type:String,
    }

})
const users=mongoose.model("users",userschema)
module.exports=users