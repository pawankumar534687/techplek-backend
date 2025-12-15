import express from "express";
import AsyncWrap from "../utils/AsyncWrap.js"
import { signup, login, allUsers, deleteUser} from "../controllers/user.controller.js";
const router = express.Router()
import authMiddleware from "../utils/verifyToken.js";


router.post("/create-user", authMiddleware,  AsyncWrap(signup))
router.post("/login", AsyncWrap(login))
router.get("/all-users", authMiddleware, AsyncWrap(allUsers))
router.delete("/delete-user/:id", authMiddleware, AsyncWrap(deleteUser))

export default router