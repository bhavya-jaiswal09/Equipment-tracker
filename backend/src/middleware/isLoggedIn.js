const { User } = require("../models/User.schema")
const { AppError } = require("../Utils/AppError")
const jwt = require("jsonwebtoken")

const isLoggedIn = async(req,res,next)=>{
    const {token} = req.cookies

    if(!token){
        throw new AppError(401, "please log in")
    }

    const payloadObject = jwt.verify(token,process.env.JWT_SECRET)

   
    const foundUser = await User.findById(payloadObject.id)

    if(!foundUser){
        throw new AppError(401,"user does not exist")
    }

    req.user = foundUser

    next()
}

module.exports = {isLoggedIn}