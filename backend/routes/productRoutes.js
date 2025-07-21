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
router.get("/category", authMiddleware, getAllCategories);
router.post("/add", authMiddleware, addProduct);
router.put("/update/:id", authMiddleware, editProduct);
router.post("/upload-image", authMiddleware, upload.single("image"), uploadProductImage);
router.post("/delete-image/:uuid", authMiddleware, deleteProductImage);
router.delete("/delete/:id", authMiddleware, deleteProductByUuid);

export default router;
