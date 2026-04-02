import express from "express";
import { createOrder, verifyPayment } from "../controllers/paymentController.js";
import { isAuthenticated } from "../middlewares/auth.js"; // ✅ ADD THIS

const router = express.Router();

router.post("/create-order", createOrder);
router.post("/verify-payment", isAuthenticated, verifyPayment); // ✅ ADD MIDDLEWARE

export default router;