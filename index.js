const express = require("express")
const connectDB = require("./connect")
const urlRoutes = require("./routes/url")
const morgan = require("morgan")
const app = express()
const port = 8000

connectDB("mongodb://localhost:27017/url-shortner")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => {
        console.error("Failed to connect to MongoDB", err)
    })
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))
app.use("/url", urlRoutes)
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})