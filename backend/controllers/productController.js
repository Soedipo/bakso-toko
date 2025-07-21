import multer from "multer";
import { pool } from "../libs/database.js";
import fs from "fs";
import path from "path";
import * as yup from "yup";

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

// Upload Products
// Yup validation schema
// Schema for validation
const productSchema = yup.object({
	name: yup.string().max(100).required(),
	description: yup.string().nullable(),
	price: yup.number().positive().required(),
	stock_quantity: yup.number().integer().min(0).required(),
	category_name: yup.string().required(),
});

export const addProduct = async (req, res) => {
	try {
		// Validate input
		const data = await productSchema.validate(req.body, { stripUnknown: true });

		// Find category_id by category_name
		const categoryRes = await pool.query("SELECT id FROM productss_categoriess WHERE name = $1", [data.category_name]);

		if (categoryRes.rowCount === 0) {
			return res.status(400).json({
				status: "failed",
				message: `Category '${data.category_name}' not found`,
			});
		}

		const categoryId = categoryRes.rows[0].id;

		// Get created_by from authenticated user UUID
		const userId = req.body?.user?.userId;

		const userRes = await pool.query("SELECT id FROM userss WHERE uuid = $1", [userId]);

		if (userRes.rowCount === 0) {
			return res.status(401).json({
				status: "failed",
				message: "Unauthorized: user not found",
			});
		}

		const createdBy = userRes.rows[0].id;

		// Insert product
		const insertRes = await pool.query(
			`INSERT INTO productss
			 (uuid, name, description, price, stock_quantity, category_id, created_by)
			 VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6)
			 RETURNING uuid, name, price, stock_quantity`,
			[data.name, data.description, data.price, data.stock_quantity, categoryId, createdBy]
		);

		const createdProduct = insertRes.rows[0];
		const product = {
			productId: createdProduct.uuid,
			name: createdProduct.name,
			price: createdProduct.price,
			stock_quantity: createdProduct.stock_quantity,
		};

		res.status(201).json({
			status: "success",
			message: "Product created",
			data: product,
		});
	} catch (error) {
		console.error(error);

		if (error.name === "ValidationError") {
			return res.status(400).json({
				status: "failed",
				message: error.message,
			});
		}

		res.status(500).json({
			status: "failed",
			message: "Server error",
		});
	}
};

export const editProduct = async (req, res) => {
	try {
		const { id } = req.params;
		console.log(id);
		// Validate input
		const data = await productSchema.validate(req.body, { stripUnknown: true });

		// Find category_id by category_name
		const categoryRes = await pool.query("SELECT id FROM productss_categoriess WHERE name = $1", [data.category_name]);

		if (categoryRes.rowCount === 0) {
			return res.status(400).json({
				status: "failed",
				message: `Category '${data.category_name}' not found`,
			});
		}

		const categoryId = categoryRes.rows[0].id;

		////  TODO: will update the column for "Updated By" field
		// Get updated_by from authenticated user UUID
		// const userRes = await pool.query("SELECT id FROM userss WHERE uuid = $1", [req.body?.user?.userId]);
		// const updatedBy = userRes.rows[0].id;

		// Update product
		const updateRes = await pool.query(
			`UPDATE productss
			 SET name = $1,
				 description = $2,
				 price = $3,
				 stock_quantity = $4,
				 category_id = $5,
				 updatedat = CURRENT_TIMESTAMP
			 WHERE uuid = $6
			 RETURNING uuid, name, price, stock_quantity`,
			[data.name, data.description, data.price, data.stock_quantity, categoryId, id]
		);

		if (updateRes.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Product not found",
			});
		}

		const updatedProduct = updateRes.rows[0];

		res.status(200).json({
			status: "success",
			message: "Product updated",
			data: {
				productId: updatedProduct.uuid,
				name: updatedProduct.name,
				price: updatedProduct.price,
				stock_quantity: updatedProduct.stock_quantity,
			},
		});
	} catch (error) {
		console.error(error);

		if (error.name === "ValidationError") {
			return res.status(400).json({
				status: "failed",
				message: error.message,
			});
		}

		res.status(500).json({
			status: "failed",
			message: "Server error",
		});
	}
};

export const deleteProductByUuid = async (req, res) => {
	const { id } = req.params;

	try {
		const result = await pool.query("DELETE FROM productss WHERE uuid = $1 RETURNING uuid", [id]);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Product not found",
			});
		}

		res.status(200).json({
			status: "success",
			message: "Product deleted",
			data: result.rows[0],
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Server error",
		});
	}
};

export const deleteProductsBulk = async (req, res) => {
	console.log(req.body);
	const { ids } = req?.body;
	if (!Array.isArray(ids) || ids.length === 0) {
		return res.status(400).json({
			status: "failed",
			message: "No product IDs provided",
		});
	}

	try {
		const placeholders = ids.map((_, i) => `$${i + 1}`).join(", ");
		const result = await pool.query(`DELETE FROM productss WHERE uuid IN (${placeholders}) RETURNING uuid`, ids);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "No products found to delete",
			});
		}

		res.status(200).json({
			status: "success",
			message: `${result.rowCount} product(s) deleted`,
			data: result.rows.map((row) => row.uuid),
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
	const { productId } = req?.body;
	console.error(productId);
	if (!productId) {
		return res.status(400).json({ status: "failed", message: "No specified product" });
	}

	if (!req.file) {
		return res.status(400).json({ status: "failed", message: "No file uploaded." });
	}

	const imageFilename = req.file.filename;

	try {
		// Retrieve the existing image filename (if any)
		const currentProduct = await pool.query({
			text: `SELECT image FROM productss WHERE uuid = $1`,
			values: [productId],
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
			values: [imageFilename, productId],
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
