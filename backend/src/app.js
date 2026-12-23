require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const { authRouter } = require("./routes/auth.route")
const app = express()

app.use(express.json())
app.use("/api/auth", authRouter)

mongoose.connect(process.env.DB_URL)
.then(()=>{
    console.log('db connected successfully')

    const PORT = process.env.PORT
    app.listen(PORT,()=>{
        console.log('app listen on port',PORT)
    })

})

