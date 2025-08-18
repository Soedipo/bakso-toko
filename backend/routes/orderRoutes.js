// routes/OrderRoutes.js
import express from "express";
import {
	createOrder,
	getOrders,
	getOrderDetail,
	getOrderSummary,
	getOrderChart,
    updateOrderStatus,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// [POST] Create Order — allowed for 'admin' or 'cashier'
router.post("/add-order", authMiddleware, roleMiddleware(["admin", "cashier"]), createOrder);

// [GET] List all Orders with optional filters (date range)
router.get("/", authMiddleware, roleMiddleware(["admin", "cashier"]), getOrders);

// [GET] Get detail of a specific Order by ID
router.get("/summary", authMiddleware, roleMiddleware(["admin", "cashier"]), getOrderSummary);
router.get("/sales-chart", authMiddleware, roleMiddleware(["admin"]), getOrderChart);
router.get("/:id", authMiddleware, roleMiddleware(["admin", "cashier"]), getOrderDetail);

// [PATCH] Update order status (completed / cancelled)
router.patch("/:id/status", authMiddleware, roleMiddleware(["admin", "cashier"]), updateOrderStatus);

export default router;
