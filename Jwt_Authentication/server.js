import express from "express"
import dotenv from "dotenv";
dotenv.config({path:'/env'});

const app= express();
app.use(express.json);

app.get("/",(req,res)=>{
    res.json({message:"hello from server"});
})


async function Startserver() {
    try {
        
        const port = 5000;

        app.listen(port,()=>{
            console.log('server running on port ');
            
        })
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }}
Startserver();