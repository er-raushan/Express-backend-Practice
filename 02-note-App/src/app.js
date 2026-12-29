const express =require('express');
const app=express();

let id=1
const notes=[];
app.use(express.json());

//Home api
app.get("/",(req,res)=>{
    res.status(200).json({
        message:"Its note app and Home page"
    })
})

//API to fetch notes
app.get("/note",(req,res)=>{
    res.status(200).json({
        message:"all Notes fetches successfully",
        note:notes
    })
})

//API to post new Note
app.post("/note",(req,res)=>{
    const data=req.body;
    notes.push({id,...data});
    id++;
    res.status(201).json({
        message:"Note created succesfull"
    })
})
//API to delete note

app.delete("/note/:id",(req,res)=>{
    const index=req.params.id-1
    delete notes[index];
    res.status(200).json({
        message:"Note deleted succesfully"
    })
})

//API to update note 
app.patch("/note/:index",(req,res)=>{
    // const desc=req.body.description;
    // const id=req.params.index-1;
    // notes[id].description=desc;

    notes[req.params.index-1]=req.body;
    
    res.status(200).json({
        message:"notes updated successfully"
    })
})


module.exports=app;