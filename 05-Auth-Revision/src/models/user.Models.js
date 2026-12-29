import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username should be unique"],
    required: true,
  },
  email: {
    type: String,
    unique: [true, "Email should be unique"],
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const userModel = mongoose.model("userData",userSchema);
export default userModel;
