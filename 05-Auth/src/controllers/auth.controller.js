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

    const AccessToken=jwt.sign({
        id:user._id,
    },config.JWT_SECRET,{expiresIn:"15m"})

    const refreshToken=jwt.sign({
        id:user._id,
    },config.JWT_SECRET,{expiresIn:"7d"})

    res.cookie("refreshToken",refreshToken,
        {
            httpOnly:true,
            maxAge:7*24*60*60*1000,
            secure:true,
            sameSite:"strict"
        })

    res.status(201).json({
        "message":"new user created",
        user,AccessToken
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


export async function refreshToken(req,res){

    const refreshToken=req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(401).json({message:"Refresh token not found"})
    }
    
    const decoded=jwt.verify(refreshToken,config.JWT_SECRET);

    const AccessToken=jwt.sign({id:decoded.id},config.JWT_SECRET,{expiresIn:"15m"})

    return res.status(200).json({
        message:"refresh token generated successsfully",
        AccessToken
    })

}