import express from "express";
import { getAllCategories, getAllProducts } from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getAllProducts);
router.get("/category", authMiddleware, getAllCategories);

export default router;
