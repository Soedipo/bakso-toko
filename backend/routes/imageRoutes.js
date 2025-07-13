import express from "express";
import {
	addTransaction,
	getDashboardInformation,
	getTransactions,
	transferMoneyToAccount,
} from "../controllers/transactionController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getTransactions);
// router.post("/add-transaction/:account_id", authMiddleware, addTransaction);

export default router;
