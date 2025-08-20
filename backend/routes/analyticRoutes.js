// routes/OrderRoutes.js
import express from "express";
import {
	getOrderSummary,
	getOrderSalesByPayMethodPieChart,
	getOrderSalesLineChart,
} from "../controllers/orderController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// [GET] Get detail of a specific Order by ID
router.get("/sales/summary", authMiddleware, roleMiddleware(["admin", "cashier"]), getOrderSummary);
router.get("/sales/by-date/linechart", authMiddleware, roleMiddleware(["admin"]), getOrderSalesLineChart);
router.get("/sales/by-method/piechart", authMiddleware, roleMiddleware(["admin"]), getOrderSalesByPayMethodPieChart);

export default router;
