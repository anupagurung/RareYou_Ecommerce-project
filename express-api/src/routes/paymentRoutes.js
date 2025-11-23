import express from "express";
import { auth } from "../middleware/auth.js";
import { initializePayment, verifyPayment } from "../controllers/paymentController.js";

const router = express.Router();

router.post("/initialize", auth, initializePayment);
router.get("/callback", verifyPayment); 
export default router;