import express from "express";
import {
    fetchLeaderboard,
    getProfile,
    login,
    logout,
    register,
    forgotPassword,
    resetPassword,
} from "../controllers/userController.js";

import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

// 🔹 AUTH ROUTES
router.post("/register", register);
router.post("/login", login);

// 🔹 PASSWORD ROUTES
router.post("/password/forgot", forgotPassword);
router.put("/password/reset/:token", resetPassword);

// 🔹 USER ROUTES
router.get("/me", isAuthenticated, getProfile);
router.get("/logout", logout);

// 🔹 LEADERBOARD
router.get("/leaderboard", fetchLeaderboard);

export default router;