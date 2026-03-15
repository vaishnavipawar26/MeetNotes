import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },
  meetings: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meeting"
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  },
  socketId:{
    type:String
  },
},{timestamps:true});

export default mongoose.model("User", userSchema);