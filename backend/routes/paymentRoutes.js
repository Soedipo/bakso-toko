// routes/paymentRoutes.js
import express from "express";
import { createPayment, getPayments, getPaymentDetail, getPaymentSummary } from "../controllers/paymentController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// [POST] Create payment — allowed for 'admin' or 'cashier'
router.post("/add-payment", authMiddleware, roleMiddleware(["admin", "cashier"]), createPayment);

// [GET] List all payments with optional filters (date range)
router.get("/", authMiddleware, roleMiddleware(["admin", "cashier"]), getPayments);

// [GET] Get detail of a specific payment by ID
router.get("/summary", authMiddleware, roleMiddleware(["admin", "cashier"]), getPaymentSummary);
router.get("/:id", authMiddleware, roleMiddleware(["admin", "cashier"]), getPaymentDetail);


export default router;
