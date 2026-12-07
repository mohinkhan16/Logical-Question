import mongoose from "mongoose";

async function connectDb() {
    try {
        const  connectDb = await mongoose.connect(process.env.MONGO_URL);
        console.log("Db connected");
        
    } catch (error) {
        throw new Error(error.message)
    }
}

export default connectDb;