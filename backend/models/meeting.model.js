import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true 
  },
  title: { 
    type: String, 
    default: "Untitled Session",
    trim: true 
  },
  transcript: { 
    type: String,
    required: true 
  },
  notes: { 
    type: [String], 
    default: [] 
  }, 
  actions: { 
    type: [String], 
    default: [] 
  },
  duration: { 
    type: String 
  }, 
  fileType: { 
    type: String,
    enum: ["video", "audio"],
    default: "video"
  }
}, { 
  timestamps: true 
});

export default mongoose.model("Meeting", meetingSchema);