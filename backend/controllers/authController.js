const Credentials=require("../models/credentials.js");
async function verify(req,res){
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
}
module.exports={verify};