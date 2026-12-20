const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const authRoutes = require("./routes/auth.routes")

const app = express()

app.use(cors({
    origin: "http://localhost:5173", // Vite default port
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.use("/auth", authRoutes)

module.exports = app