import express from "express";

import { register, login, updateProfile, getUserProfile } from "../controllers/authController.js";
import { auth } from "../middleware/auth.js"; 

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.put("/update-profile", auth, updateProfile);

router.get("/profile", auth, getUserProfile);

export default router;