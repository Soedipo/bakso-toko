import { pool } from "../libs/database.js";

export const getAllProducts = async (req, res) => {
	try {
		const result = await pool.query(`
      SELECT
        p.id,
		p.uuid,
        p.name,
        p.price,
        p.stock_quantity,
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
