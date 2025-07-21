import express from "express";
import {
	addProduct,
	deleteProductByUuid,
	deleteProductImage,
	deleteProductsBulk,
	editProduct,
	getAllCategories,
	getAllProducts,
	upload,
	uploadProductImage,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Product
router.get("/", authMiddleware, getAllProducts);
router.post("/", authMiddleware, addProduct);
router.put("/:id", authMiddleware, editProduct);
router.delete("/delete/:id", authMiddleware, deleteProductByUuid);
router.delete("/bulk-delete", authMiddleware, deleteProductsBulk);

// Category
router.get("/category", authMiddleware, getAllCategories);

// Product Image
router.post("/upload-image", authMiddleware, upload.single("image"), uploadProductImage);
router.post("/delete-image/:uuid", authMiddleware, deleteProductImage);

export default router;
