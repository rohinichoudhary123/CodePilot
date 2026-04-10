import express from "express"
import foldersRouter from "./folders/index.js"
import fileRouter from "./files/index.js"
import authRouter from "./auth/auth.router.js"
import aiRouter from "./ai/ai.router.js"
const router = express.Router()

router.use("/folder" , foldersRouter)
router.use("/file" , fileRouter)
router.use("/" , authRouter)
router.use("/ai" , aiRouter)

export default router