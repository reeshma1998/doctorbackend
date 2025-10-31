const express=require("express")
require('dotenv').config()
const cors=require("cors")
const router=require("./routes/router")
require("./DB/dbConnections")
// create express server
const pfserver=express()
// enable cors
pfserver.use(cors())
// use middleware
pfserver.use(express.json())
pfserver.use(router)
// front doctors display image
pfserver.use('/uploads',express.static('./uploads'))
const PORT=process.env.PORT|| 3000

pfserver.listen(PORT,()=>{
    console.log(`pfserver running at port${PORT}`);
    
})