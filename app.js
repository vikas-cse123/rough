import express from "express"
import fs from "fs/promises"
const app = express()
const PORT = 4000
app.use(express.json())
app.get("/",(req,res) => {
    res.end("Hi")
})
app.post("/webhook",(req,res) => {
    
    fs.writeFile(`./pop/${Date.now()}.json`,JSON.stringify(req.body,null,2))
    res.status(200).json({a:"ok"})
})
app.listen(PORT,() =>{
    console.log("Server started");
})