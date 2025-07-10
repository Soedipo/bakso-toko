import express from "express";
import { createPayment } from "../controllers/paymentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Only admin and cashier can create payments
router.post("/add-payment", authMiddleware, roleMiddleware(["admin", "cashier"]), createPayment);

export default router;
