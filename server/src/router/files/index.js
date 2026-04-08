import express from "express";
import { createFile, deleteFile, readFile, UpdateFile } from "../../controller/files/index.js";
const router = express.Router();

router.post("/createFile", createFile);
router.post("/readFile", readFile);
router.post("/updateFile" , UpdateFile)
router.post("/unLink" , deleteFile)
export default router;
