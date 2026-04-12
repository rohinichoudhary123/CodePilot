import dotenv from "dotenv"
dotenv.config()
import express from "express"
import Router from "./router/index.js"
// import authRouter from "./router/auth/auth.router.js"
import cookieParser from "cookie-parser";
import cors from "cors"


const app = express()


app.use(cors({
    origin:"http://localhost:5173",
     credentials: true
    
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api/v1" , Router)
// app.use("/api/auth" , authRouter)


export default app