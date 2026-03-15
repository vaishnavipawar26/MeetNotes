import mongoose from "mongoose";

const ConnectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL); // no extra options
    console.log("DB connected");
  } catch (error) {
    console.error("DB connection error:", error.message);
  }
};

export default ConnectDb;