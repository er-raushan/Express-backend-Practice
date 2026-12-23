import userModel from "../models/user.Models.js";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import config from "../config/config.js";


export async function register(req,res) {

    const {username,email,password}={...req.body};

    const isAlreadyRegister=await userModel.findOne({ $or :[{username},{email}]});

    console.log(isAlreadyRegister)

    if(isAlreadyRegister){
        return res.status(409).json({
            "message":"user already present"
        })
    }

    const hashedPassword=crypto.createHash("sha256").update(password).digest("hex");

    const user=await userModel.create({
        username,
        email,
        password:hashedPassword,
    })

    const token=jwt.sign({ id:user._id } ,config.JWT_SECRET,{expiresIn : "1d"})



    return res.status(201).json({
        "message":"User Created successfully",
        "user":user,
        token
    })

   
}

export async function getMe(req,res) {
   const token= req.headers.authorization?.split(" ")[1];
    // console.log(token);

   if(!token){
    return res.status(409).json({"message":"user not found"})
   }

   const decoded=jwt.verify(token,config.JWT_SECRET);
   
//    console.log(decoded.id);

   const user=await userModel.findById(decoded.id)
   
   return res.status(200).json({
    "message":"user fetched successfull",
    "user": {
        "username":user.username,
        "email":user.email,
    }
   })
    
}