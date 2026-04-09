import express from "express";
import {getMeController, loginController, logoutController, refreshTokenController, registerController} from "../controller/auth.Controller.js"

const authRouter = express.Router()

authRouter.post("/register" ,  registerController)
authRouter.post("/login" , loginController)
authRouter.get("/get-me" ,getMeController)
authRouter.get("/refreshToken" , refreshTokenController)
authRouter.get("/logout" , logoutController)

export default authRouter