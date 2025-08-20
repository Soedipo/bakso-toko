import express from "express";

// Existing routes
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
import accountRoutes from "./accountRoutes.js";
import transactionRoutes from "./transactionRoutes.js";

// POS routes
import productRoutes from "./productRoutes.js";
import paymentMethodRoutes from "./paymentMethodRoutes.js";
import orderRoutes from "./orderRoutes.js";
import analyticRoutes from "./analyticRoutes.js";

const router = express.Router();

// Existing modules
router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/account", accountRoutes);
router.use("/transaction", transactionRoutes);

// POS modules
router.use("/product", productRoutes);
router.use("/payment-method", paymentMethodRoutes);
router.use("/order", orderRoutes);
router.use("/analytics", analyticRoutes);

export default router;
