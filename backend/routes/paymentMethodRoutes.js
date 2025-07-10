import express from "express";
import { getPaymentMethods } from "../controllers/paymentMethodController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getPaymentMethods);

export default router;
