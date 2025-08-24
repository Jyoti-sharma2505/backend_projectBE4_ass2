const { error } = require("console");
const mongoose=require("mongoose");
require("dotenv").config();

const mongo=process.env.MONGO_URL;

const initilizationData= async ()=>{
  await mongoose.connect(mongo)
  .then(()=>{
    console.log("Connected Successfully")
  }).catch((error)=>console.log("Not Connected db",error))
}

module.exports={initilizationData};