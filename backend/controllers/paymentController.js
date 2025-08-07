import { pool } from "../libs/database.js";

export const createPayment = async (req, res) => {
	const client = await pool.connect();
	try {
		const { userId: userUuid } = req.body.user;
		const { paymentMethodId, totalAmount, cartItems } = req.body;

		if (!paymentMethodId || !totalAmount || !cartItems || cartItems.length === 0) {
			return res.status(400).json({
				status: "failed",
				message: "Provide all required fields.",
			});
		}

		await client.query("BEGIN");

		// Get numeric ID from UUID
		const userResult = await client.query(`SELECT id FROM userss WHERE uuid = $1`, [userUuid]);

		if (userResult.rowCount === 0) {
			await client.query("ROLLBACK");
			return res.status(404).json({
				status: "failed",
				message: "User not found.",
			});
		}

		const userId = userResult.rows[0].id;

		// Insert into payment
		const paymentResult = await client.query(
			`INSERT INTO paymentss (created_by, payment_method_id, status_id, total_amount)
     		VALUES ($1, $2, $3, $4) 
			RETURNING id`,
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

export const getPayments = async (req, res) => {
	try {
		const {
			startDate,
			endDate,
			page = 1,
			limit = 10,
			order = "desc",
			cashier_name,
			status_id,
			payment_method_id,
		} = req.query;

		const conditions = [];
		const values = [];

		if (startDate && endDate) {
			values.push(startDate, endDate);
			conditions.push(
				`p."createdat" BETWEEN $${values.length - 1}::date AND $${
					values.length
				}::date + INTERVAL '1 day' - INTERVAL '1 second'`
			);
		} else if (startDate) {
			values.push(startDate);
			conditions.push(`p."createdat" >= $${values.length}::date`);
		} else if (endDate) {
			values.push(endDate);
			conditions.push(`p."createdat" <= $${values.length}::date + INTERVAL '1 day' - INTERVAL '1 second'`);
		}

		// Cashier name filter
		if (cashier_name) {
			values.push(`%${cashier_name}%`);
			conditions.push(`u.name ILIKE $${values.length}`);
		}

		// Status ID filter
		if (status_id) {
			values.push(status_id);
			conditions.push(`p.status_id = $${values.length}`);
		}

		// Payment method ID filter
		if (payment_method_id) {
			values.push(payment_method_id);
			conditions.push(`p.payment_method_id = $${values.length}`);
		}

		const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

		const offset = (parseInt(page) - 1) * parseInt(limit);
		const orderBy = order.toLowerCase() === "asc" ? "ASC" : "DESC";

		// Total count for pagination
		const countQuery = `
			SELECT COUNT(DISTINCT p.id) AS total_count
			FROM paymentss p
			LEFT JOIN userss u ON p.created_by = u.id
			${whereClause};`;

		const countResult = await pool.query(countQuery, values);
		const totalCount = parseInt(countResult.rows[0].total_count);

		// Main query with pagination
		const query = `
			SELECT 
				p.id, 
				p.uuid, 
				p.payment_number, 
				p.status_id,
				ps.name AS status,
				p.payment_method_id,
				pm.name AS payment_method,
				u.name AS cashier_name,
				p.total_amount, 
				p."createdat",
				COUNT(pp.id) AS total_items
			FROM paymentss p
			LEFT JOIN paymentss_productss pp ON pp.payment_id = p.id
			LEFT JOIN paymentss_statusess ps ON p.status_id = ps.id
			LEFT JOIN paymentss_methodss pm ON p.payment_method_id = pm.id
			LEFT JOIN userss u ON p.created_by = u.id
			${whereClause}
			GROUP BY p.id, ps.name, pm.name, u.name
			ORDER BY p."createdat" ${orderBy}
			LIMIT $${values.length + 1}
			OFFSET $${values.length + 2};`;

		values.push(limit, offset);
		const result = await pool.query(query, values);

		// Get payment UUIDs from the current page
		const paymentUuids = result.rows.map((row) => row.uuid);
		if (paymentUuids.length > 0) {
			const placeholders = paymentUuids.map((_, idx) => `$${idx + 1}`).join(", ");
			const itemQuery = `
				SELECT 
					pp.payment_id,
					pp.product_id,
					pr.name,
					pp.unit_price,
					pp.quantity,
					pp.total_price
				FROM paymentss_productss pp
				LEFT JOIN paymentss p ON p.id = pp.payment_id
				LEFT JOIN productss pr ON pr.id = pp.product_id
				WHERE p.uuid IN (${placeholders});`;

			const itemRes = await pool.query(itemQuery, paymentUuids);

			// Group items by payment UUID
			const itemsByPayment = {};
			itemRes.rows.forEach((item) => {
				const payment = result.rows.find((row) => row.id === item.payment_id);
				if (!payment) return;
				const uuid = payment.uuid;
				if (!itemsByPayment[uuid]) itemsByPayment[uuid] = [];
				itemsByPayment[uuid].push({
					product_id: item.product_id,
					name: item.name,
					unit_price: item.unit_price,
					quantity: item.quantity,
					total_price: item.total_price,
				});
			});

			// Attach to main results
			result.rows.forEach((row) => {
				row.items = itemsByPayment[row.uuid] || [];
			});
		}

		const totalPages = Math.ceil(totalCount / limit);
		const currentPage = Number(page);

		res.status(200).json({
			status: "success",
			data: result.rows,
			pagination: {
				page: currentPage,
				limit: Number(limit),
				count: result.rowCount, // number of items in current page
				totalCount, // total items from count query
				totalPages, // total number of pages
				hasNextPage: currentPage < totalPages,
				hasPreviousPage: currentPage > 1,
				nextPage: currentPage < totalPages ? currentPage + 1 : null,
				prevPage: currentPage > 1 ? currentPage - 1 : null,
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ status: "failed", message: "Failed to get payments." });
	}
};

// /controllers/paymentController.js
export const getPaymentDetail = async (req, res) => {
	try {
		const { id } = req.params;

		const payment = await pool.query(
			`
			SELECT p.id, p.uuid, p.total_amount, p.createdat, pm.name AS method, u.name AS cashier
			FROM paymentss p
			LEFT JOIN paymentss_methodss pm ON pm.id = p.payment_method_id
			LEFT JOIN userss u ON u.id = p.created_by
			WHERE p.uuid = $1`,
			[id]
		);

		const items = await pool.query(
			`
			SELECT pp.product_id, pr.name, pp.quantity, pp.unit_price, pp.total_price
			FROM paymentss_productss pp
			JOIN productss pr ON pr.id = pp.product_id
			WHERE pp.payment_id = $1
		`,
			[payment.rows[0].id]
		);

		if (!payment.rows.length) {
			return res.status(404).json({ status: "failed", message: "Payment not found." });
		}

		res.status(200).json({
			status: "success",
			data: {
				...payment.rows[0],
				items: items.rows,
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ status: "failed", message: error.message });
	}
};

export const getPaymentSummary = async (req, res) => {
	try {
		const { startDate, endDate } = req.query;

		// Always filter by status_id = 2 (Completed)
		const baseStatusFilter = `WHERE status_id = $1`;
		const baseValues = [2];

		// Filtered conditions
		let filterClause = baseStatusFilter;
		let filterValues = [...baseValues];
		let paramIndex = 2;

		if (startDate && endDate) {
			filterClause += ` AND createdat BETWEEN $${paramIndex}::date AND $${
				paramIndex + 1
			}::date + INTERVAL '1 day' - INTERVAL '1 second'`;
			filterValues.push(startDate, endDate);
			paramIndex += 2;
		} else if (startDate) {
			filterClause += ` AND createdat >= $${paramIndex}::date`;
			filterValues.push(startDate);
			paramIndex += 1;
		} else if (endDate) {
			filterClause += ` AND createdat <= $${paramIndex}::date`;
			filterValues.push(endDate);
			paramIndex += 1;
		}

		// Query all 3 summaries in parallel
		const [total, today, filtered] = await Promise.all([
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS total_sales,
					COUNT(id) AS total_transactions
				FROM paymentss
				${baseStatusFilter}`,
				baseValues
			),
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS today_sales,
					COUNT(id) AS today_transactions
				FROM paymentss
				WHERE status_id = $1 AND DATE(createdat) = CURRENT_DATE`,
				baseValues
			),
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS filtered_sales,
					COUNT(id) AS filtered_transactions
				FROM paymentss
				${filterClause}`,
				filterValues
			),
		]);

		res.status(200).json({
			success: true,
			data: {
				total_sales: total.rows[0].total_sales,
				total_transactions: total.rows[0].total_transactions,
				today_sales: today.rows[0].today_sales,
				today_transactions: today.rows[0].today_transactions,
				filtered_sales: filtered.rows[0].filtered_sales,
				filtered_transactions: filtered.rows[0].filtered_transactions,
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ success: false, message: "Failed to fetch summary" });
	}
};

export const getPaymentChart = async (req, res) => {
	try {
		const { filter } = req.query;
		const values = [2]; // Completed status only
		let query,
			expectedKeys = [];

		const now = new Date();
		const currentYear = now.getFullYear();
		const currentMonth = now.getMonth() + 1; // 1-based
		const currentDate = now.getDate();

		switch (filter) {
			case "week":
				query = `
					SELECT 
						EXTRACT(DOW FROM createdat)::int + 1 AS date_key,
						COALESCE(SUM(total_amount), 0) AS sales
					FROM paymentss
					WHERE status_id = $1
						AND createdat >= date_trunc('week', CURRENT_DATE)
						AND createdat < date_trunc('week', CURRENT_DATE) + interval '7 days'
					GROUP BY date_key
					ORDER BY date_key`;
				expectedKeys = [1, 2, 3, 4, 5, 6, 7]; // Sunday=1 to Saturday=7
				break;

			case "month3": {
				const months = [((currentMonth - 2 + 11) % 12) + 1, ((currentMonth - 1 + 11) % 12) + 1, currentMonth];
				expectedKeys = months;
				query = `
					SELECT 
						EXTRACT(MONTH FROM createdat)::int AS date_key,
						COALESCE(SUM(total_amount), 0) AS sales
					FROM paymentss
					WHERE status_id = $1
						AND createdat >= date_trunc('month', CURRENT_DATE) - interval '2 months'
						AND createdat < date_trunc('month', CURRENT_DATE) + interval '1 month'
					GROUP BY date_key
					ORDER BY date_key`;
				break;
			}

			case "month":
				query = `
					SELECT 
						EXTRACT(DAY FROM createdat)::int AS date_key,
						COALESCE(SUM(total_amount), 0) AS sales
					FROM paymentss
					WHERE status_id = $1
						AND createdat >= date_trunc('month', CURRENT_DATE)
						AND createdat < date_trunc('month', CURRENT_DATE) + interval '1 month'
					GROUP BY date_key
					ORDER BY date_key`;
				const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
				expectedKeys = Array.from({ length: daysInMonth }, (_, i) => i + 1);
				break;

			case "year":
				query = `
					SELECT 
						EXTRACT(MONTH FROM createdat)::int AS date_key,
						COALESCE(SUM(total_amount), 0) AS sales
					FROM paymentss
					WHERE status_id = $1
						AND EXTRACT(YEAR FROM createdat) = EXTRACT(YEAR FROM CURRENT_DATE)
					GROUP BY date_key
					ORDER BY date_key`;
				expectedKeys = Array.from({ length: 12 }, (_, i) => i + 1); // Months 1–12
				break;

			case "all":
				query = `
					SELECT 
						EXTRACT(YEAR FROM createdat)::int AS date_key,
						COALESCE(SUM(total_amount), 0) AS sales
					FROM paymentss
					WHERE status_id = $1
					GROUP BY date_key
					ORDER BY date_key`;
				// No fixed expectedKeys for all years
				break;

			default:
				return res.status(400).json({ success: false, message: "Invalid filter type" });
		}

		const result = await pool.query(query, values);

		// Map existing rows
		const dataMap = {};
		result.rows.forEach((row) => {
			dataMap[row.date_key] = parseFloat(row.sales);
		});

		let finalData;
		if (expectedKeys.length) {
			// Pad missing keys
			finalData = expectedKeys.map((key) => ({
				date_key: key,
				sales: dataMap[key] ?? 0,
			}));
		} else {
			// For "all", return as is
			finalData = result.rows.map((row) => ({
				date_key: parseInt(row.date_key),
				sales: parseFloat(row.sales),
			}));
		}

		res.status(200).json({
			success: true,
			data: finalData,
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ success: false, message: "Failed to fetch chart data" });
	}
};
