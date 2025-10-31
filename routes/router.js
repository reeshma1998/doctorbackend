const express=require("express")
const usercontroller=require("../controller/usercontroller")
const doctorcontroller=require("../controller/doctorcontroller")
const jwtmiddileware=require("../middileware/jwtmiddileware")
const multermiddleware=require("../middileware/multermiddileware")
const appoinmentcontroller=require("../controller/appoinmentcontroller")
const paymentcontroller=require("../controller/paymentcontroller")
const router=new express.Router()
router.post('/register',usercontroller.registerController)
router.post('/login',usercontroller.logincontroller)
router.post('/adddoctor',jwtmiddileware,multermiddleware.single('doctorimg'),doctorcontroller.addDoctorscontroller)
router.get('/gethomedoctor',doctorcontroller.Homedoctorcontroller)
router.get('/getalldoctors',jwtmiddileware,doctorcontroller.getalldoctors)
router.get('/get-onedoctor',jwtmiddileware,doctorcontroller.getonedoctorcontroller)
router.put('/edit/doctor/:id',jwtmiddileware,multermiddleware.single('doctorimg'),doctorcontroller.updatedoctorController)
router.delete('/delete/project/:id',jwtmiddileware,doctorcontroller.deletedoctorcontroller)
router.put('/edit/profile',jwtmiddileware,multermiddleware.single('profilepic'),usercontroller.profileUpdatecontroller)
router.post('/addapoinment',jwtmiddileware,appoinmentcontroller.createappoinmentcontroller)
router.get('/allappointment',jwtmiddileware,appoinmentcontroller.getAllappointmentsController)
router.put('/appointments/:id', jwtmiddileware, appoinmentcontroller.updateappointmentStatus);
router.get('/getapoinment/:id', jwtmiddileware, appoinmentcontroller.getAppoinmentById);
router.post('/order',jwtmiddileware,paymentcontroller.createrazorpay)
router.put('/verify/:id',jwtmiddileware,paymentcontroller.verifysignaturecontroller)
// router.get('/allappointmentadmin',jwtmiddileware,appoinmentcontroller.getAllappointmentsadminController)
router.get('/allappointmentadmin',jwtmiddileware,appoinmentcontroller.getadmindatacontroller)
router.get('/onepatientappointment/:id',jwtmiddileware,appoinmentcontroller.getpatientappointmentController)



module.exports=router
 