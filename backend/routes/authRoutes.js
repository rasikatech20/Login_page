const express=require("express");
const router=express.Router();

const {verify}=require("../controllers/authController.js");
router.post("/verify",verify);

module.exports=router;