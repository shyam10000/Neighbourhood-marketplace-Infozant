const express = require("express")
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")

const authRoutes = require("./routes/auth")
const postRoutes = require("./routes/posts")
const serviceRoutes = require("./routes/services")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/auth",authRoutes)
app.use("/api/posts",postRoutes)
app.use("/api/services",serviceRoutes)

app.listen(5000,()=>{
 console.log("Server running on 5000")
})