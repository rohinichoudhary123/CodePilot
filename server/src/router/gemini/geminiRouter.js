import express from "express"
import { geminiController } from "../../controller/gemini/geminiController.js"

const geminiRouter = express.Router()


geminiRouter.get("/gemini/:prompt" , geminiController)

export default geminiRouter