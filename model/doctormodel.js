
const mongoose = require("mongoose");

const doctorschema = new mongoose.Schema({
  doctorname: {
    type: String,
    required: true,
  },
  specialty: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,       
    
  },
  experiance: {
    type: String,
    required: true,
  },
  contact: {
    type: Number,
    required: true,
    unique: true,       
  },
  fees: {
    type: Number,
    required: true,
  },
  doctorimg: {
    type: String,
    required: true,
  },
  timeslot: {
    type: Array,   
    required: true,
  },
  tokens: {
    type: Number,
    default: 0,
  },
  
 
  
});  

const doctors = mongoose.model("doctors", doctorschema);
module.exports = doctors;
