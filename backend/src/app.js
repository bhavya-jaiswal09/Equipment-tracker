require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const { authRouter } = require("./routes/auth.route")
const app = express()
const cookieParser = require("cookie-parser")
const { equipmentRouter } = require("./routes/equipment.route")

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRouter)
app.use("/api/equipment", equipmentRouter)

mongoose.connect(process.env.DB_URL)
.then(()=>{
    console.log('db connected successfully')

    const PORT = process.env.PORT
    app.listen(PORT,()=>{
        console.log('app listen on port',PORT)
    })

})

