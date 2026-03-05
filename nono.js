import express from "express"
import dotenv from "dotenv"

dotenv.config()

const port = process.env.PORT
const host = process.env.HOST
const app = express()

app.use(express.json())

app.get("/", (req,res) => {
     res.send("hello nono")
} )

app.get("/fire", (req,res) => {
    res.send("hello fire")
})
app.get("/water", (req,res) => {
    res.send("hello air")
})

app.listen(port, () => {
  console.log(`Server is running on ${host}:${port}`)
})