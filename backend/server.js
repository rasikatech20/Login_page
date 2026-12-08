const Credentials=require("./models/credentials.js");
const mongoose=require("mongoose");

const express=require("express");
const cors=require("cors");

const dotenv=require("dotenv");
dotenv.config(); //process.env.PORT

const app=express();
app.use(cors());
app.use(express.json());

//endpoints
app.post("/verify",async (req,res)=>{
    try{
        const cred=await Credentials.find({
            "username":req.body.username,
            "password":req.body.password
        });
        if(cred.length==0){
            return res.status(404).json({
                "message":"Invalid username/password"
            });
        }
        return res.status(200).json({
            "message":"Login Successful!"
        });
    }
    catch(Error){
        res.status(404).json({
            "message":"Unexpected errors"
        });
    }
})

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("mongodb connected successfully!");
}).catch(error=>{
    console.log(error);
});

app.listen(5000,()=>{
    console.log("backend is running");
});