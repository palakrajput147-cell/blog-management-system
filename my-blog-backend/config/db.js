const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/blog project")
        console.log("mongodb connected");

    }catch(err){
        console.error("error",err.message);
         process.exit(1);
        
    }
}   
 module.exports = connectDB;