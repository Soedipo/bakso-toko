import multer from "multer";
import { pool } from "../libs/database.js";
import fs from "fs";
import path from "path";

// Get Products
export const getAllProducts = async (req, res) => {
	try {
		const result = await pool.query(`
      SELECT
        p.id,
		p.uuid,
        p.name,
        p.description,
        p.price,
        p.stock_quantity,
        p.image,
        p.updatedat,
        c.name AS category_name
      FROM productss p
      LEFT JOIN productss_categoriess c ON p.category_id = c.id
      ORDER BY p.name ASC
    `);

		res.status(200).json({
			status: "success",
			data: result.rows,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Server error",
		});
	}
};

// Get Categories
export const getAllCategories = async (req, res) => {
	try {
		const result = await pool.query(`
			SELECT uuid, name
			FROM productss_categoriess
			ORDER BY name ASC`);

		res.status(200).json({
			status: "success",
			data: result.rows,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Server error",
		});
	}
};

// Product Image Controller
/// Storage configuration
const multerStorage = multer.diskStorage({
	destination: function (req, file, cb) {
		const uploadPath = "images/products/";
		if (!fs.existsSync(uploadPath)) {
			fs.mkdirSync(uploadPath, { recursive: true });
		}
		cb(null, uploadPath);
	},
	filename: function (req, file, cb) {
		cb(null, `image-${Date.now()}` + path.extname(file.originalname));
	},
});

const multerFilter = (req, file, cb) => {
	if (!file.originalname.match(/.(png|jpg|jpeg)$/)) {
		// upload only png and jpg format
		return cb(new Error("Please upload a Image"));
	}
	cb(null, true);
};

export const upload = multer({
	storage: multerStorage,
	fileFilter: multerFilter,
});

// Upload image controller
export const uploadProductImage = async (req, res) => {
	const { product } = req?.body;

	if (!req.body.product) {
		return res.status(400).json({ status: "failed", message: "No specified product" });
	}

	if (!req.file) {
		return res.status(400).json({ status: "failed", message: "No file uploaded." });
	}

	const productUuid = typeof product === "string" ? JSON.parse(product).uuid : product?.uuid;
	const imageFilename = req.file.filename;

	try {
		// Retrieve the existing image filename (if any)
		const currentProduct = await pool.query({
			text: `SELECT image FROM productss WHERE uuid = $1`,
			values: [productUuid],
		});

		const currentImage = currentProduct.rows[0]?.image;

		// Delete the old image file if it exists
		if (currentImage) {
			const oldImagePath = path.join(process.cwd(), "images/products", currentImage);

			fs.promises
				.unlink(oldImagePath)
				.then(() => {
					console.log(`Deleted old image: ${oldImagePath}`);
				})
				.catch((unlinkError) => {
					console.warn(`Could not delete old image: ${unlinkError.message}`);
				});
		}

		const result = await pool.query({
			text: `UPDATE productss 
			SET image = $1, updatedAt = CURRENT_TIMESTAMP 
			WHERE uuid = $2 
			RETURNING name`,
			values: [imageFilename, productUuid],
		});

		res.status(200).json({
			status: "success",
			message: "Image uploaded successfully.",
			product: result.rows[0].name,
			filename: imageFilename,
			imageUrl: `/images/products/${imageFilename}`,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ status: "failed", message: "Error saving image to product." });
	}
};

// Delete Image Controller
export const deleteProductImage = async (req, res) => {
	const { uuid } = req.params;

	try {
		const result = await pool.query({
			text: `SELECT image FROM productss WHERE uuid = $1`,
			values: [uuid],
		});

		const imageFilename = result.rows[0]?.image;

		if (!imageFilename) {
			return res.status(404).json({ status: "failed", message: "Image not found in database." });
		}

		const imagePath = path.join(process.cwd(), "images/products", imageFilename);

		// Delete file
		fs.unlink(imagePath, (err) => {
			if (err) console.warn("File not found or already deleted:", err.message);
		});

		// Clear DB field
		await pool.query({
			text: `UPDATE productss SET image = NULL WHERE uuid = $1`,
			values: [uuid],
		});

		res.status(200).json({ status: "success", message: "Image deleted successfully." });
	} catch (err) {
		console.error(err);
		res.status(500).json({ status: "failed", message: "Failed to delete image." });
	}
};
