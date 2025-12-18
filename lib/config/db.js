import mongoose from "mongoose";

export const ConnectDb=async()=>{
    await mongoose.connect('mongodb+srv://souravTiwari:dbUserPassword@cluster0.d7rtvjx.mongodb.net/blogApp')
    console.log("Db connected")
}