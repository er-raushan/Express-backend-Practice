import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    unique: [true, "Username is already present"],
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: [true, "email is already present"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
  },
});

const userModel = mongoose.model("users", userSchema);

export default userModel;
