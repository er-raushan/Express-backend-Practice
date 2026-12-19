const mongoose=require('mongoose');

async function connectDB(){
    await mongoose.connect("mongodb+srv://raushan:Op779zA8S30nlkCX@backend-learning.qrr0v6o.mongodb.net/thorr")
    console.log("Connected to DB")
}

module.exports=connectDB