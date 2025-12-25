import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        if (conn) {
            console.log("Database connected succesfully");
        }
    } catch (error) {
        console.log("Error in connecting Database",error);
    }
};
export default connectDb;