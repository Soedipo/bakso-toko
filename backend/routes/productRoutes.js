import express from "express";
import {
	addCategory,
	addProduct,
	deleteCategory,
	deleteProductByUuid,
	deleteProductImage,
	deleteProductsBulk,
	editCategory,
	editProduct,
	getAllCategories,
	getAllProducts,
	getProductImage,
	upload,
	uploadProductImage,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import imageAuthMiddleware from "../middleware/imageAuthMiddleware.js";

const router = express.Router();

// Product
router.get("/", authMiddleware, getAllProducts);
router.post("/", authMiddleware, addProduct);
router.patch("/:id", authMiddleware, editProduct);
router.delete("/delete/:id", authMiddleware, deleteProductByUuid);
router.delete("/delete-bulk", authMiddleware, deleteProductsBulk);

// Category
router.get("/category", authMiddleware, getAllCategories);
router.post("/category", authMiddleware, addCategory);
router.patch("/category/:uuid", authMiddleware, editCategory);
router.delete("/category/:uuid", authMiddleware, deleteCategory);

// Product Image
router.get("/image/:filename", imageAuthMiddleware, getProductImage);
router.post("/upload-image", authMiddleware, upload.single("image"), uploadProductImage);
router.post("/delete-image/:uuid", authMiddleware, deleteProductImage);

export default router;
