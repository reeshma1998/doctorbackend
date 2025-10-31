const mongoose=require("mongoose")

const connectionstring=process.env.CONNECTION_STRING
mongoose.connect(connectionstring).then(res=>{
    console.log("pfsever connected to mongodbAtlas");
    
}).catch(err=>{
        console.log(err);

})
    
