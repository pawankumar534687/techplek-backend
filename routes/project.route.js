import express from "express";
import AsyncWrap from "../utils/AsyncWrap.js"
import { createProject, getDataById,getAllProject,updateProject,deleteproject } from "../controllers/project.controller.js";
import authMiddleware from "../utils/verifyToken.js";
const router = express.Router()


router.post("/create-project", authMiddleware, AsyncWrap(createProject))
router.get("/get-project-data/:id", authMiddleware, AsyncWrap(getDataById))
router.get("/all-projects",  authMiddleware, AsyncWrap(getAllProject))
router.put("/edit-project/:id", authMiddleware, AsyncWrap(updateProject))
router.delete("/delete-project/:id", authMiddleware, AsyncWrap(deleteproject))


export default router