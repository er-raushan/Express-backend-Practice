import mongoose from 'mongoose';
import config from '../config/config.js';

async function connectDB(){

    try{
       await mongoose.connect(config.Mongo_URI)
       console.log("connected to DB")

    }catch(err){
        console.error("problem in DB connecion",err);
    }
}

export default connectDB;