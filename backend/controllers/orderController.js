import { pool } from "../libs/database.js";
import { getOrderDetailSchema, salesByMethodPieChartSchema } from "../libs/validationSchemas.js";

export const createOrder = async (req, res) => {
	const client = await pool.connect();
	try {
		const { userId: userUuid } = req.body.user;
		const { paymentMethodId, orderTypeId, totalAmount, cartItems } = req.body;

		if (!paymentMethodId || !orderTypeId || !totalAmount || !cartItems || cartItems.length === 0) {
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

		// Insert into Order
		const OrderResult = await client.query(
			`INSERT INTO orderss (created_by, order_type_id, payment_method_id, order_status_id, total_amount)
     		VALUES ($1, $2, $3, $4, $5) 
			RETURNING id`,
			[userId, orderTypeId, paymentMethodId, 1, totalAmount]
		);

		const OrderId = OrderResult.rows[0].id;

		for (const item of cartItems) {
			await client.query(
				`INSERT INTO orderss_productss (order_id, product_id, quantity, note, unit_price, total_price)
         		VALUES ($1, $2, $3, $4, $5, $6)`,
				[OrderId, item.id, item.quantity, item.note, item.unit_price, item.total_price]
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
			message: "Order completed successfully.",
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

export const getOrders = async (req, res) => {
	try {
		const {
			startDate,
			endDate,
			page = 1,
			limit = 10,
			order = "desc",
			cashier_name,
			order_status_id,
			payment_method_id,
			order_number,
			product_name, // ✅ new
			order_type_id, // ✅ new
		} = req.query;

		const conditions = [];
		const values = [];

		if (startDate && endDate) {
			values.push(startDate, endDate);
			conditions.push(
				`o."createdat" BETWEEN $${values.length - 1}::date AND $${
					values.length
				}::date + INTERVAL '1 day' - INTERVAL '1 second'`
			);
		} else if (startDate) {
			values.push(startDate);
			conditions.push(`o."createdat" >= $${values.length}::date`);
		} else if (endDate) {
			values.push(endDate);
			conditions.push(`o."createdat" <= $${values.length}::date + INTERVAL '1 day' - INTERVAL '1 second'`);
		}

		// Order number filter
		if (order_number) {
			values.push(`%${req.query.order_number}%`);
			conditions.push(`o.order_number ILIKE $${values.length}`);
		}

		// Cashier name filter
		if (cashier_name) {
			values.push(`%${cashier_name}%`);
			conditions.push(`u.name ILIKE $${values.length}`);
		}

		// Status ID filter
		if (order_status_id) {
			values.push(order_status_id);
			conditions.push(`o.order_status_id = $${values.length}`);
		}

		// Payment method ID filter
		if (payment_method_id) {
			values.push(payment_method_id);
			conditions.push(`o.payment_method_id = $${values.length}`);
		}

		// Order type filter
		if (order_type_id) {
			values.push(order_type_id);
			conditions.push(`o.order_type_id = $${values.length}`);
		}

		// Product name filter
		if (product_name) {
			values.push(`%${product_name}%`);
			conditions.push(`
				EXISTS (
					SELECT 1 
					FROM orderss_productss op2
					JOIN productss pr2 ON pr2.id = op2.product_id
					WHERE op2.order_id = o.id
					AND pr2.name ILIKE $${values.length}
				)
			`);
		}

		const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

		const offset = (parseInt(page) - 1) * parseInt(limit);
		const orderBy = order.toLowerCase() === "asc" ? "ASC" : "DESC";

		// Total count for pagination
		const countQuery = `
			SELECT COUNT(DISTINCT o.id) AS total_count
			FROM orderss o
			LEFT JOIN userss u ON o.created_by = u.id
			${whereClause};`;

		const countResult = await pool.query(countQuery, values);
		const totalCount = parseInt(countResult.rows[0].total_count);

		// Main query with pagination
		const query = `
			SELECT 
				o.id, 
				o.uuid, 
				o.order_number, 
				o.order_status_id,
				ps.name AS status,
				o.order_type_id,
				ot.name AS order_type,
				o.payment_method_id,
				pm.name AS payment_method,
				u.name AS cashier_name,
				o.total_amount, 
				o."createdat",
				COUNT(op.id) AS total_items
			FROM orderss o
				LEFT JOIN orderss_productss op ON op.order_id = o.id
				LEFT JOIN productss pr ON pr.id = op.product_id
				LEFT JOIN orderss_statusess ps ON o.order_status_id = ps.id
				LEFT JOIN orderss_typess ot ON o.order_type_id = ot.id
				LEFT JOIN paymentss_methodss pm ON o.payment_method_id = pm.id
				LEFT JOIN userss u ON o.created_by = u.id
			${whereClause}
			GROUP BY o.id, ps.name, pm.name, u.name, ot.name
			ORDER BY o."createdat" ${orderBy}
			LIMIT $${values.length + 1}
			OFFSET $${values.length + 2};`;

		values.push(limit, offset);
		const result = await pool.query(query, values);

		// Get Order UUIDs from the current page
		const OrderUuids = result.rows.map((row) => row.uuid);
		if (OrderUuids.length > 0) {
			const placeholders = OrderUuids.map((_, idx) => `$${idx + 1}`).join(", ");
			const itemQuery = `
				SELECT 
					op.order_id,
					op.product_id,
					pr.name,
					op.unit_price,
					op.quantity,
					op.total_price,
					op.note
				FROM orderss_productss op
				LEFT JOIN orderss o ON o.id = op.order_id
				LEFT JOIN productss pr ON pr.id = op.product_id
				WHERE o.uuid IN (${placeholders});`;

			const itemRes = await pool.query(itemQuery, OrderUuids);

			// Group items by Order UUID
			const itemsByOrder = {};
			itemRes.rows.forEach((item) => {
				const Order = result.rows.find((row) => row.id === item.order_id);
				if (!Order) return;
				const uuid = Order.uuid;
				if (!itemsByOrder[uuid]) itemsByOrder[uuid] = [];
				itemsByOrder[uuid].push({
					product_id: item.product_id,
					name: item.name,
					unit_price: item.unit_price,
					quantity: item.quantity,
					total_price: item.total_price,
					note: item.note,
				});
			});

			// Attach to main results
			result.rows.forEach((row) => {
				row.items = itemsByOrder[row.uuid] || [];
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
		res.status(500).json({ status: "failed", message: "Failed to get Orders." });
	}
};

// /controllers/OrderController.js
export const getOrderDetail = async (req, res) => {
	try {
		// ✅ Validate params first
		await getOrderDetailSchema.validate(req.params, { abortEarly: false });

		const { id } = req.params;

		const Order = await pool.query(
			`
			SELECT o.id, o.uuid, o.total_amount, o.createdat, ot.name AS order_type, pm.name AS payment_method, u.name AS cashier
			FROM orderss o
			LEFT JOIN paymentss_methodss pm ON pm.id = o.payment_method_id
			LEFT JOIN orderss_typess ot ON o.order_type_id = ot.id
			LEFT JOIN userss u ON u.id = o.created_by
			WHERE o.uuid = $1`,
			[id]
		);

		if (!Order.rows.length) {
			return res.status(404).json({ status: "failed", message: "Order not found." });
		}

		const items = await pool.query(
			`
			SELECT op.product_id, pr.name, op.quantity, op.unit_price, op.total_price
			FROM orderss_productss op
			JOIN productss pr ON pr.id = op.product_id
			WHERE op.order_id = $1
		`,
			[Order.rows[0].id]
		);

		res.status(200).json({
			status: "success",
			data: {
				...Order.rows[0],
				items: items.rows,
			},
		});
	} catch (error) {
		console.error(error);

		// ✅ If validation error, send 400 instead of 500
		if (error.name === "ValidationError") {
			return res.status(400).json({
				status: "failed",
				message: error.errors, // array of validation messages
			});
		}

		res.status(500).json({ status: "failed", message: error.message });
	}
};

export const getOrderSummary = async (req, res) => {
	try {
		const { startDate, endDate } = req.query;

		// Always filter by order_status_id = 2 (Completed)
		const baseStatusFilter = `WHERE order_status_id = $1`;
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
			// Total (completed + cancelled)
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS total_sales,
					COUNT(id) AS total_transactions,
					COUNT(*) FILTER (WHERE order_status_id = 2) AS total_completed_transactions,
					COUNT(*) FILTER (WHERE order_status_id = 3) AS total_cancelled_transactions
				FROM orderss
				WHERE order_status_id IN ($1, $2)`,
				[2, 3] // Completed + Cancelled
			),

			// Today (completed + cancelled)
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS today_sales,
					COUNT(id) AS today_transactions,
					COUNT(*) FILTER (WHERE order_status_id = 2) AS today_completed_transactions,
					COUNT(*) FILTER (WHERE order_status_id = 3) AS today_cancelled_transactions
				FROM orderss
				WHERE order_status_id IN ($1, $2) AND DATE(createdat) = CURRENT_DATE`,
				[2, 3] // Completed + Cancelled
			),

			// Filtered (keep as-is)
			pool.query(
				`SELECT
					COALESCE(SUM(total_amount), 0) AS filtered_sales,
					COUNT(id) AS filtered_transactions
				FROM orderss
				${filterClause}`,
				filterValues
			),
		]);

		res.status(200).json({
			success: true,
			data: {
				total_sales: total.rows[0].total_sales,
				total_transactions: total.rows[0].total_transactions,
				total_completed_transactions: total.rows[0].total_completed_transactions,
				total_cancelled_transactions: total.rows[0].total_cancelled_transactions,

				today_sales: today.rows[0].today_sales,
				today_transactions: today.rows[0].today_transactions,
				today_completed_transactions: today.rows[0].today_completed_transactions,
				today_cancelled_transactions: today.rows[0].today_cancelled_transactions,

				filtered_sales: filtered.rows[0].filtered_sales,
				filtered_transactions: filtered.rows[0].filtered_transactions,
			},
		});
	} catch (error) {
		console.error(error);
		res.status(500).json({ success: false, message: "Failed to fetch summary" });
	}
};

export const getOrderSalesLineChart = async (req, res) => {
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
					FROM orderss
					WHERE order_status_id = $1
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
					FROM orderss
					WHERE order_status_id = $1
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
					FROM orderss
					WHERE order_status_id = $1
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
					FROM orderss
					WHERE order_status_id = $1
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
					FROM orderss
					WHERE order_status_id = $1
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
				[key]: dataMap[key] ?? 0,
			}));
		} else {
			// For "all", return as is
			finalData = result.rows.map((row) => ({
				[parseInt(row.date_key)]: parseFloat(row.sales),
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

export const getOrderSalesByPayMethodPieChart = async (req, res) => {
	try {
		// ✅ Validate query params
		const { filter, start, end } = await salesByMethodPieChartSchema.validate(req.query, {
			abortEarly: false,
			stripUnknown: true,
		});

		const values = [2]; // Completed status
		let dateCondition = "";
		let appliedFilter = filter;

		// 1️⃣ Predefined filters
		if (filter) {
			switch (filter) {
				case "today":
					dateCondition = `AND DATE(o.createdat) = CURRENT_DATE`;
					break;
				case "week":
					dateCondition = `AND DATE_TRUNC('week', o.createdat) = DATE_TRUNC('week', CURRENT_DATE)`;
					break;
				case "month":
					dateCondition = `AND DATE_TRUNC('month', o.createdat) = DATE_TRUNC('month', CURRENT_DATE)`;
					break;
				case "year":
					dateCondition = `AND DATE_TRUNC('year', o.createdat) = DATE_TRUNC('year', CURRENT_DATE)`;
					break;
				default:
					appliedFilter = "month"; // fallback if wrong value
					dateCondition = `AND DATE_TRUNC('month', o.createdat) = DATE_TRUNC('month', CURRENT_DATE)`;
					break;
			}
		}
		// 2️⃣ Custom range
		else if (start && end) {
			values.push(start, end);
			dateCondition = `AND DATE(o.createdat) BETWEEN $2 AND $3`;
			appliedFilter = "custom";
		}
		// 3️⃣ Default → month
		else {
			appliedFilter = "month";
			dateCondition = `AND DATE_TRUNC('month', o.createdat) = DATE_TRUNC('month', CURRENT_DATE)`;
		}

		const query = `
			SELECT 
				pm.name AS payment_method,
				COALESCE(SUM(o.total_amount), 0) AS sales
			FROM orderss o
			JOIN paymentss_methodss pm ON pm.id = o.payment_method_id
			WHERE o.order_status_id = $1
			${dateCondition}
			GROUP BY pm.name
			ORDER BY pm.name
		`;

		const result = await pool.query(query, values);

		const finalData = {
			cash: 0,
			qris: 0,
		};
		result.rows.forEach((row) => {
			finalData[row.payment_method] = parseFloat(row.sales);
		});

		res.status(200).json({
			success: true,
			filter: appliedFilter,
			range: appliedFilter === "custom" ? { start, end } : undefined,
			data: finalData,
		});
	} catch (error) {
		if (error.name === "ValidationError") {
			return res.status(400).json({
				success: false,
				message: "Invalid query parameters",
				errors: error.errors,
			});
		}

		console.error(error);
		res.status(500).json({ success: false, message: "Failed to fetch chart data" });
	}
};

export const updateOrderStatus = async (req, res) => {
	const client = await pool.connect();
	try {
		const { id } = req.params; // UUID of the order
		const { status } = req.body; // expected: "completed" or "cancelled"

		if (!id || !status) {
			return res.status(400).json({
				status: "failed",
				message: "Order ID and status are required.",
			});
		}

		// Map status string to ID (assuming 2 = completed, 3 = cancelled)
		const statusMap = {
			completed: 2,
			cancelled: 3,
		};

		const newStatusId = statusMap[status.toLowerCase()];
		if (!newStatusId) {
			return res.status(400).json({
				status: "failed",
				message: "Invalid status. Use 'completed' or 'cancelled'.",
			});
		}

		await client.query("BEGIN");

		// Lock the order
		const orderRes = await client.query(
			`SELECT id, order_status_id 
			 FROM orderss 
			 WHERE uuid = $1 FOR UPDATE`,
			[id]
		);

		if (orderRes.rowCount === 0) {
			await client.query("ROLLBACK");
			return res.status(404).json({
				status: "failed",
				message: "Order not found.",
			});
		}

		const order = orderRes.rows[0];
		if (order.order_status_id === newStatusId) {
			await client.query("ROLLBACK");
			return res.status(400).json({
				status: "failed",
				message: `Order is already marked as ${status}.`,
			});
		}

		// Update order status
		await client.query(
			`UPDATE orderss 
			 SET order_status_id = $1, updatedat = NOW() 
			 WHERE id = $2`,
			[newStatusId, order.id]
		);

		await client.query("COMMIT");

		res.status(200).json({
			status: "success",
			message: `Order marked as ${status}.`,
		});
	} catch (error) {
		await client.query("ROLLBACK");
		console.error(error);
		res.status(500).json({
			status: "failed",
			message: "Failed to update order status.",
			error: error.message,
		});
	} finally {
		client.release();
	}
};
