import express from "express"
import { createFolder, deletedFolder, readFolder, UpdateFolder } from "../../controller/folder/index.js"

const router = express.Router()


router.post("/create" , createFolder)
router.post("/readFolder" ,readFolder )
router.post("/rename" , UpdateFolder)
router.post("/deleted" , deletedFolder)
export default router