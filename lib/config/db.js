import mongoose from "mongoose";

export const ConnectDb = async () => {
  
    if (mongoose.connections[0].readyState) {
        return;
    }
    
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Db connected");
    } catch (error) {
        console.log("Db connection error:", error);
    }
}