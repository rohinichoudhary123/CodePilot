import dotenv from "dotenv"
dotenv.config()
import express from "express"
import Router from "./router/index.js"
import authRouter from "./router/auth.router.js"




const app = express()


app.use(express.json())

app.use("/api/v1" , Router)
app.use("/api/auth" , authRouter)


export default app