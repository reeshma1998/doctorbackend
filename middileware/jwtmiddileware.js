const jwt=require("jsonwebtoken")

const jwtmiddileware=(req,res,next)=>{
    console.log("inside the jwtmiddileware");
    const token = req.headers['authorization']?.split(" ")[1];

    try{
        const jwtresponse = jwt.verify(token, process.env.JWT_PASSWORD);
        console.log(jwtresponse);
        req.userId = jwtresponse.userId;
        next()
        

    }
    catch(err){
        res.status(401).json("Authorization fail")
    }
}
module.exports=jwtmiddileware