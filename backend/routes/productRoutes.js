import express from "express";
import {
	addProduct,
	deleteProductByUuid,
	deleteProductImage,
	editProduct,
	getAllCategories,
	getAllProducts,
	upload,
	uploadProductImage,
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getAllProducts);
router.post("/", authMiddleware, addProduct);
router.put("/:id", authMiddleware, editProduct);
router.delete("/:id", authMiddleware, deleteProductByUuid);
router.get("/category", authMiddleware, getAllCategories);
router.post("/upload-image", authMiddleware, upload.single("image"), uploadProductImage);
router.post("/delete-image/:uuid", authMiddleware, deleteProductImage);

export default router;
