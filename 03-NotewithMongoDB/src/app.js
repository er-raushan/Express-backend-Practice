const express=require('express')
const noteModel=require('../src/model/note.model')
const app=express();


app.use(express.json());

//API to post Data on DB
app.post("/notes",async (req,res)=>{
    const data=req.body;
    await noteModel.create({
        title:data.title,
        description:data.description
    })
    res.status(201).json({
        message:"note created succesfully"
    })

})

//API to get all data and single data + filter single data
app.get("/notes",async(req,res)=>{
    const data =await noteModel.find();
    // const data =await noteModel.findOne({
    //     title: "its title"
    // });

    res.status(200).json({
        message:"all notes fetched successfuly",
        notes:data
    })
})


//API to delete note by ID
app.delete("/notes/:id",async (req,res)=>{
    const id=req.params.id;
    await noteModel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({
            message:"note deleted successfuly",    
        })
    
})


//API to update data by ID
app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id
    const des=req.body.description;
    await noteModel.findOneAndUpdate({_id:id},{description:des})


    res.status(200).json({
        message:"data updated sucessfull"
    })


})



module.exports=app