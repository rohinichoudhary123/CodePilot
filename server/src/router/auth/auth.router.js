import express from "express";
import {registerController , loginController  , getMeController, refreshTokenController , logoutController} from "../../controller/auth/auth.Controller.js"

const authRouter = express.Router()

authRouter.post("/register" , registerController )
authRouter.post("/login" , loginController)
authRouter.get("/get-me" ,getMeController)
authRouter.get("/refreshToken" , refreshTokenController)
authRouter.get("/logout" , logoutController)


export default authRouter