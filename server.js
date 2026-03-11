const express = require("express")
const cors = require("cors")

const animeRoutes = require("./routes/anime")
const characterRoutes = require("./routes/character")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/anime", animeRoutes)
app.use("/character", characterRoutes)

app.get("/", (req,res)=>{
    res.json({
        name: "Jojo Anime API",
        status: "running"
    })
})

const PORT = 3000

app.listen(PORT, ()=>{
    console.log("Server running on port", PORT)
})