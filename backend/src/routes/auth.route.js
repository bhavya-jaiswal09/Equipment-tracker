const express = require("express");
const validator = require("validator")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const { AppError } = require("../Utils/AppError");
const { User } = require("../models/User.schema");

const router = express.Router()

router.post("/signup", async(req,res)=>{
    const {name, email, password} = req.body;

    if(!name || !email || !password){
        throw new AppError(400, "please enter all the fields")
    }

    const isStrongPassword = validator.isStrongPassword(password)

    if(!isStrongPassword){
        throw new AppError(400,"please enter strong passaword")
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const createdUser = await User.create({
        name,email,password : hashedPassword
    })

    res.status(201).json({
        msg : "user created",
        data : createdUser
    })
})

router.post("/login",async(req,res)=>{

    const {email, password} = req.body

    if(!email || !password){
        throw new AppError(400, "please enter all the fields..")
    }

    const foundUser = await User.findOne({email}).select("+password")

    if(!foundUser){
        throw new AppError(404, "user does not exist")
    }

    const isCorrectPassword = await bcrypt.compare(password, foundUser.password)

    if(!isCorrectPassword){
        throw new AppError(401, "invalid credential")
    }

    const token = jwt.sign({id:foundUser._id},process.env.JWT_SECRET,{expiresIn:"1d"})

    res
    .status(200)
    .cookie("token", token)
    .json({
        msg : "logged in"
    })
})

router.post("/logout", async(req,res)=>{
    res.clearCookie("token").json({
        msg : "user logged out"
    })
})


module.exports = {
    authRouter : router
}