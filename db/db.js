import mongoose from "mongoose";
import confi from '../config/index.js';

export const connectDB = async () => {
  try {
    await mongoose.connect(confi.MONGO_URL);
    console.log(" Connected to MongoDB");
  } catch (error) {
    console.error(" MongoDB connection error:", error);
    process.exit(1);
  }
};

export const disConnectDB = async ()=>{
  try {
    await mongoose.disconnect()
  } catch (error) {
    console.log(error)
  }
}