const mongoose=require("mongoose");
const credentialSchema=new mongoose.Schema({
    "username":{
        type:String,
        req :true,
        default:"rasika123"
    },
    "password":String
});
module.exports=mongoose.model("credentials",credentialSchema);