const mongoose = require("mongoose")

const equipmentSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
        minLength : 1,
        maxLength : 100
    },
    type : {
        type : String,
        required : true,
        trim : true,
        minLength : 3,
        maxLength : 100
    },
    status : {
        type : String,
        enum : ["operational", "maintenance", "offline"],
        default : "operational"
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        immutable : true
    }
},{timestamps:true})

const Equipment = mongoose.model("Equipment", equipmentSchema)

module.exports = {Equipment}