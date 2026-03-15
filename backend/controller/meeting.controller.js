import Meeting from "../models/meeting.model.js";

export const saveMeeting = async (req, res) => {
  try {
    const { title, transcript, notes, actions, fileType, duration } = req.body;

    const newMeeting = new Meeting({
      userId: req.userId, // Matches req.userId from your isAuth middleware
      title,
      transcript,
      notes: req.body.notes || [],
      actions: req.body.actions || [],
      fileType,
      duration: req.body.duration || "0:00"
    });

    const savedMeeting = await newMeeting.save();
    res.status(201).json(savedMeeting);
  } catch (error) {
    console.error("Error saving meeting:", error);
    res.status(500).json({ message: "Failed to save meeting history", error: error.message });
  }
};

export const getAllMeetings = async (req, res) => {
  try {
    // Again, change req.user._id to req.userId
    const meetings = await Meeting.find({ userId: req.userId }).sort({ createdAt: -1 });
    res.status(200).json(meetings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching history" });
  }
};