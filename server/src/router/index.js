import express from "express"
import foldersRouter from "./folders/index.js"
import fileRouter from "./files/index.js"
const router = express.Router()

router.use("/folder" , foldersRouter)
router.use("/file" , fileRouter)

export default router