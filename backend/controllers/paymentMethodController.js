import { pool } from "../libs/database.js";

export const getPaymentMethods = async (req, res) => {
	try {
		const result = await pool.query(`
      SELECT id, uuid, name FROM paymentss_methodss ORDER BY name ASC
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
