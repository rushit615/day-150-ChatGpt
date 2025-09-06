const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken');
async function registerUser(req,res){
const{fullName:{firstName,lastName},email,password}=req.body;
const bcrypt = require('bcryptjs');
const isUserExist = await userModel.findOne({
    email
})
if(isUserExist){
    return res.status(400).json({
        message:"User Already Exist"
    })
}
const hashPassword = bcrypt.hash(password,10)
const user = await userModel.create({
    fullName:{firstName,lastName},
    email,
    password:hashPassword    
})

const token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY)

res.cookies("token",token)
res.status(201).json({
    message:"User Registered Successfully",
    user,
})}


async function loginUser(req,res){

    const {email,password} = req.body;

const user=await userModel.find({email})

if(!user){
    return res.status(400).json({   
        message:"User Not Found"
    })
}
const isPasswordMatch = bcrypt.compare(password,user.password)

if(!isPasswordMatch){
    return res.status(400).json({
        message:"Invalid Credentials"
    })

}
token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY)

res.cookies("token",token)
res.status(200).json({
    message:"Login Successful",
    user})
}
module.exports= { registerUser, loginUser }