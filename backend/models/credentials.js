const mongoose=require("mongoose");
const credentialSchema=new mongoose.Schema({
    "username":{
        type:String,
        required :true,
        default:"rasika"
    },
    "password":{
        type:String,
        required :true,
        default:"rasika@123"
    }
});
module.exports=mongoose.model("credentials",credentialSchema);