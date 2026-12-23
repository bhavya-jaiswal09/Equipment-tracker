const mongoose = require("mongoose")
const validator = require("validator")

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        minLength : 1,
        maxLength : 50
    },

    email : {
        type : String,
        required: true,
        trim : true,
        unique : true,
        validate : [
            (info)=>{
                return validator.isEmail(info)
            },
            "{VALUE} is not a valid email",
        ],

    },

    password : {
        type : String,
        required : true,
        select : false
    }
},{timestamps:true})

const User = mongoose.model("User", userSchema)

module.exports = {
    User
}