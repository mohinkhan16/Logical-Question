import express from "express"
import dotenv from "dotenv";
dotenv.config({path:'/env'});
import HttpError from "./middleware/HttpError";
import connectDb from "./config/db";

const app= express();
app.use(express.json);

app.get("/",(req,res)=>{
    res.json({message:"hello from server"});
})

//Route not found
app.use((req,res,nect)=>{
    next(new HttpError("request rout not found",404))
})


//Error handling
app.use((error,req,res,next)=>{
    if(res.hederSent){
        return next(error)
    }
    res.status(error.statusCode || 500).json({
        success:true,
        message:error.message||"internal server error"
    })
})


async function Startserver() {
    try {
        
        await connectDb();
        const port = process.env.PORT||5000;

        app.listen(port,()=>{
            console.log('server running on port ');
            
        })
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }}
Startserver();