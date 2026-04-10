import express from "express"
import { chat}  from "../../controller/ai/ai.controller.js"

const aiRouter = express.Router()

aiRouter.get("/c/:prompt"  , chat)

export default aiRouter