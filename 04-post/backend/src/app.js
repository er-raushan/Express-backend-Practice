const express=require('express');
const multer=require('multer');
const app=express();
const uploadFile=require('./services/storage.service');
const postModel=require('./model/post.model');
const cors=require('cors')

app.use(express.json());
app.use(cors())
const upload=multer({storage:multer.memoryStorage()})

app.post("/create-post",upload.single("image"),async (req,res)=>{

    // console.log(req.body)
    // console.log(req.file)
    const result=await uploadFile(req.file.buffer)
    console.log(result)
    const post=await postModel.create({
        image:result.url,
        caption:req.body.caption,
    })
    res.status(201).json({
        message:"new post created",
        post
    })

})




app.get("/posts",async (req,res)=>{

   const postall= await postModel.find();
    return res.status(200).json({
        message:"all post data",
          post:postall,
       
    })
})



module.exports=app