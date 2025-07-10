import { pool } from "../libs/database.js";

export const createPayment = async (req, res) => {
	const client = await pool.connect();
	try {
		const { userId } = req.body.user;
		const { paymentMethodId, totalAmount, cartItems } = req.body;

		if (!paymentMethodId || !totalAmount || !cartItems || cartItems.length === 0) {
			return res.status(400).json({
				status: "failed",
				message: "Provide all required fields.",
			});
		}

		await client.query("BEGIN");

		const paymentResult = await client.query(
			`INSERT INTO paymentss (user_id, payment_method_id, status_id, total_amount)
       VALUES ($1, $2, $3, $4) RETURNING id`,
			[userId, paymentMethodId, 2, totalAmount]
		);
		const paymentId = paymentResult.rows[0].id;

		for (const item of cartItems) {
			await client.query(
				`INSERT INTO paymentss_productss (payment_id, product_id, quantity, unit_price, total_price)
         VALUES ($1, $2, $3, $4, $5)`,
				[paymentId, item.id, item.quantity, item.unit_price, item.total_price]
			);

			await client.query(
				`UPDATE productss
         SET stock_quantity = stock_quantity - $1
         WHERE id = $2`,
				[item.quantity, item.id]
			);
		}

		await client.query("COMMIT");

		res.status(200).json({
			status: "success",
			message: "Payment completed successfully.",
		});
	} catch (error) {
		await client.query("ROLLBACK");
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: error.message,
		});
	} finally {
		client.release();
	}
};
