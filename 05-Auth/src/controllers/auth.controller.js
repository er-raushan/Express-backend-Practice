import userModel from '../models/user.model.js'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import config from "../config/config.js"

export async function register(req,res) {
    const {username,email,password} = {...req.body}
    const isUserAlreadyPresent =await userModel.findOne({
        $or:[
            {username},{email}
        ]
    })
    if(isUserAlreadyPresent){
        res.status(409).json({
            "message":"username or email already present"
        })
    }

    const hashedpassword=crypto.createHash("sha256").update(password).digest("hex"); 
    const user=await userModel.create({
        username,
        email,
        password:hashedpassword
    })

    const token=jwt.sign({
        id:user._id,
    },config.JWT_SECRET,)

    res.status(201).json({
        "message":"new user created",
        user,token
    }) 
}



export async function getMe(req,res){
    const token=req.headers.authorization?.split(" ")[1];

    if(!token){
        return res.status(401).json({
            "message":"user not found"
        })
    }
    const decoded=jwt.verify(token,config.JWT_SECRET);
    
    const user=await userModel.findById(decoded.id)
    console.log(user);
    
    res.status(200).json({
        "message":"Data fetched successfull",
        "user":{
            "username":user.username,
            "email":user.email,
        }
    })

}