const mongoose=require("mongoose");

const express=require("express");
const cors=require("cors");

const dotenv=require("dotenv");
dotenv.config(); //process.env.PORT

const app=express();
app.use(cors());
app.use(express.json());

//endpoints
const auth=require("./routes/authRoutes.js");
app.use("/",auth);

mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("mongodb connected successfully!");
}).catch(error=>{
    console.log(error);
});

app.listen(5000,()=>{
    console.log("backend is running");
});