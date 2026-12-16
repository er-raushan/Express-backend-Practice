const express=require('express');
const app=express();


app.get("/",(req,res)=>{
    res.send("Hii I am Home")
})

app.get("/help",(req,res)=>{
    res.send("Wanna Get Some HElp")
})

app.get("/about",(req,res)=>{
    res.send("Hii I am About Page")
})

app.get("/contact",(req,res)=>{
    res.send("It is Contact Us page")
})

module.exports=app