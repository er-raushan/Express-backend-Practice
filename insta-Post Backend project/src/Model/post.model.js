const mongoose = require("mongoose");


const postSchema =new mongoose.schema({
  image: String,
  caption: String,
});

const postModel = mongoose.Model("Post", postSchema);
module.exports=postModel