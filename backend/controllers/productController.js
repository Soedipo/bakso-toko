import multer from "multer";
import { pool } from "../libs/database.js";
import fs from "fs";
import path from "path";
import { productSchema } from "../libs/validationSchemas.js";
import { supabase } from "../libs/supabase.js";
import crypto from "crypto";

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
				 category_id = $5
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
		// First, get the image filename (if any)
		const imageResult = await pool.query("SELECT image FROM productss WHERE uuid = $1", [id]);
		const imageFilename = imageResult.rows[0]?.image;

		// Delete the product
		const result = await pool.query("DELETE FROM productss WHERE uuid = $1 RETURNING uuid", [id]);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Product not found",
			});
		}

		// If image exists, attempt to delete file
		if (imageFilename) {
			const imagePath = path.join(process.cwd(), "images/products", imageFilename);
			fs.unlink(imagePath, (err) => {
				if (err) {
					console.warn("Failed to delete image:", err.message);
				} else {
					console.log("Image deleted:", imageFilename);
				}
			});
		}

		// Always send response once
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
		// Get image filenames before deletion
		const placeholders = ids.map((_, i) => `$${i + 1}`).join(", ");
		const imageQuery = await pool.query(`SELECT uuid, image FROM productss WHERE uuid IN (${placeholders})`, ids);
		const imageMap = new Map(imageQuery.rows.map((row) => [row.uuid, row.image]));

		// Delete products
		const result = await pool.query(`DELETE FROM productss WHERE uuid IN (${placeholders}) RETURNING uuid`, ids);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "No products found to delete",
			});
		}

		// Delete image files if they exist
		result.rows.forEach((row) => {
			const imageFilename = imageMap.get(row.uuid);
			if (imageFilename) {
				const imagePath = path.join(process.cwd(), "images/products", imageFilename);
				fs.unlink(imagePath, (err) => {
					if (err) {
						console.warn(`Failed to delete image for uuid ${row.uuid}:`, err.message);
					} else {
						console.log(`Image deleted for uuid ${row.uuid}:`, imageFilename);
					}
				});
			}
		});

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

// Add Category
export const addCategory = async (req, res) => {
	try {
		const { name } = req.body;

		if (!name || name.trim() === "") {
			return res.status(400).json({
				status: "failed",
				message: "Nama kategori wajib diisi.",
			});
		}

		const result = await pool.query(
			`
			INSERT INTO productss_categoriess (uuid, name)
			VALUES (gen_random_uuid(), $1)
			RETURNING uuid, name`,
			[name.trim()]
		);

		res.status(201).json({
			status: "success",
			data: result.rows[0],
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Gagal menambahkan kategori.",
		});
	}
};

// Edit Category
export const editCategory = async (req, res) => {
	try {
		const { uuid } = req.params;
		const { name } = req.body;

		if (!name || name.trim() === "") {
			return res.status(400).json({
				status: "failed",
				message: "Nama kategori wajib diisi.",
			});
		}

		const result = await pool.query(
			`
			UPDATE productss_categoriess
			SET name = $1
			WHERE uuid = $2
			RETURNING uuid, name
			`,
			[name.trim(), uuid]
		);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Kategori tidak ditemukan.",
			});
		}

		res.status(200).json({
			status: "success",
			data: result.rows[0],
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Gagal mengubah kategori.",
		});
	}
};

// Delete Category
export const deleteCategory = async (req, res) => {
	try {
		const { uuid } = req.params;

		if (!uuid) {
			return res.status(400).json({
				status: "failed",
				message: "UUID kategori tidak ditemukan.",
			});
		}

		const result = await pool.query(
			`
			DELETE FROM productss_categoriess
			WHERE uuid = $1
			RETURNING uuid`,
			[uuid]
		);

		if (result.rowCount === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Kategori tidak ditemukan.",
			});
		}

		res.status(200).json({
			status: "success",
			message: "Kategori berhasil dihapus.",
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Gagal menghapus kategori.",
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
	storage: multer.memoryStorage(),
	fileFilter: multerFilter,
});

export const uploadProductImage = async (req, res) => {
	const { productId } = req?.body;

	if (!productId) {
		return res.status(400).json({ status: "failed", message: "No specified product" });
	}

	if (!req.file) {
		return res.status(400).json({ status: "failed", message: "No file uploaded." });
	}

	const fileExt = path.extname(req.file.originalname);
	const fileCode = `${productId}${fileExt}`;
	const fileName = crypto.createHash("md5").update(fileCode).digest("hex");

	try {
		// ✅ check if product exists
		const checkProduct = await pool.query({
			text: `SELECT uuid, name FROM productss WHERE uuid = $1`,
			values: [productId],
		});

		if (checkProduct.rows.length === 0) {
			return res.status(404).json({
				status: "failed",
				message: "Product not found.",
			});
		}

		// ✅ bucket = "images", folder = "products"
		const { error: uploadError } = await supabase.storage
			.from("images")
			.upload(`products/${fileName}`, req.file.buffer, {
				contentType: req.file.mimetype,
				upsert: true,
			});

		if (uploadError) throw uploadError;

		// ✅ get public URL
		const { data } = supabase.storage.from("images").getPublicUrl(`products/${fileName}`);
		const publicUrl = data.publicUrl;

		// ✅ update DB
		const result = await pool.query({
			text: `UPDATE productss 
             SET image = $1
             WHERE uuid = $2 
             RETURNING name`,
			values: [fileName, productId],
		});

		res.status(200).json({
			status: "success",
			message: "Image uploaded successfully.",
			product: result.rows[0].name,
			filename: fileName,
			imageUrl: publicUrl,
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
		// 🔎 1. Check if product exists and has an image
		const result = await pool.query({
			text: `SELECT image FROM productss WHERE uuid = $1`,
			values: [uuid],
		});

		if (result.rowCount === 0) {
			return res.status(404).json({ status: "failed", message: "Product not found." });
		}

		const imageFilename = result.rows[0]?.image;
		if (!imageFilename) {
			return res.status(404).json({ status: "failed", message: "No image associated with this product." });
		}

		// 🗑 2. Delete image from Supabase Storage
		const { error: deleteError } = await supabase.storage.from("images").remove([`products/${imageFilename}`]);

		if (deleteError) {
			console.error(deleteError);
			return res.status(500).json({ status: "failed", message: "Failed to delete image from storage." });
		}

		// 🗑 3. Clear image field in DB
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

export const getProductImage = async (req, res) => {
	const { filename } = req.params;

	try {
		// ✅ fetch from Supabase storage (bucket: images/products)
		const { data, error } = await supabase.storage.from("images").download(`products/${filename}`);

		if (error || !data) {
			return res.status(404).json({ status: "failed", message: "Image not found" });
		}

		// Convert ReadableStream → Buffer
		const buffer = Buffer.from(await data.arrayBuffer());

		// Optional: detect MIME type (if needed use 'mime-types' package)
		res.setHeader("Content-Type", "image/jpeg"); // or dynamic based on filename
		res.send(buffer);
	} catch (err) {
		console.error(err);
		res.status(500).json({ status: "failed", message: "Error retrieving image" });
	}
};
