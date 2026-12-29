const express = require('express');
const app = express();
const postModel =require('./Model/post.model')
const multer=require('multer')

app.use(express.json())
const upload=multer({storage:multer.memoryStorage()})

app.post("/create-post",upload.single("image"),(req,res)=>{
    console.log(req.body);
    console.log(req.file);
    

    res.status(200).json({
        message:"New Data added"
    })
})









module.exports=app