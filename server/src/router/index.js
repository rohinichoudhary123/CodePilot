import express from "express"
import foldersRouter from "./folders/index.js"
import fileRouter from "./files/index.js"
import authRouter from "./auth/auth.router.js"
import aiRouter from "./ai/ai.router.js"
import geminiRouter from "./gemini/geminiRouter.js"
const router = express.Router()

router.use("/folder" , foldersRouter)
router.use("/file" , fileRouter)
router.use("/" , authRouter)
router.use("/ai" , aiRouter)
router.use("/apiAi" , geminiRouter)


export default router