const express = require("express")
const router = express.Router()
const {isLoggedIn} = require("../middleware/isLoggedIn")
const { AppError } = require("../Utils/AppError")
const { Equipment } = require("../models/equipment.schema")
const mongoose = require("mongoose")

router.get("/me", isLoggedIn, async(req,res)=>{
    res.status(201).json({
        data : req.user
    })
})

router.post("/", isLoggedIn, async(req,res)=>{
    const {name,type,status} = req.body

    if(!name || !type || !status){
        throw new AppError(400,"please enter all the fields")
    }

    const addedEquipment = await Equipment.create({
        name,type,status,createdBy:req.user._id
    })

    res.status(201).json({
        msg : "equipment added",
        data : addedEquipment
    })
})

router.get("/",isLoggedIn, async(req,res)=>{
    const allEquipment = await Equipment.find().populate("createdBy", "name email")

    res.status(200).json({
        msg : "get all equipment",
        data : allEquipment
    })
})

router.get("/:id", isLoggedIn,  async(req,res)=>{
    
    const {id} = req.params

    if(!mongoose.isValidObjectId(id)){
        throw new AppError(400,"invalid id")
    }

    const equipment = await Equipment.findById(id).populate("createdBy", "name")

    if(!equipment){
        throw new AppError(404, "equipment not found")
    }

    res.status(200).json({
        msg : "get equipment by id",
        data: equipment
    })
})

router.patch("/:id", isLoggedIn,  async(req,res)=>{
    const {id} = req.params

    const {name, type, status} = req.body

    if(!mongoose.isValidObjectId(id)){
        throw new AppError(400, "invalid id")
    }

    if(name == undefined && type == undefined && status == undefined){
        throw new AppError(400,"please provide atleast one filed")
    }

    const equipment = await Equipment.findByIdAndUpdate(id,{
        name,
        type,
        status
    },{runValidators:true, new:true})


    if(!equipment){
        throw new AppError(404, "equipment not found")
    }

    res.status(200)
    .json({
        msg : "equipment updated",
        data : equipment
    })
})

router.delete("/:id", isLoggedIn, async(req,res)=>{
    const {id} = req.params
    if(!mongoose.isValidObjectId(id)){
        throw new AppError(400,"Invalid id")
    }

    const deletedEqipment = await Equipment.findByIdAndDelete(id)

    if(!deletedEquipment){
        throw new AppError(404,"equipment not found")
    }

    res.status(200).json({
        msg : "equipment deleted"
    })
})

module.exports = {
    equipmentRouter : router
}