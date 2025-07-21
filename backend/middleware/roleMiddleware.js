import { pool } from "../libs/database.js";

const roleMiddleware = (allowedRoles = []) => {
	return async (req, res, next) => {
		try {
			const userId = req.user?.userId || req.body.user?.userId || null;

			if (!userId) {
				return res.status(401).json({ status: "auth_failed", message: `No user information found. ${req.user}` });
			}

			console.log(userId);

			// Query the user's role
			const result = await pool.query(
				`SELECT r.name FROM userss u 
                LEFT JOIN roless r 
                ON u.role_id = r.id 
                WHERE u.uuid = $1`,
				[userId]
			);

			const userRole = result.rows[0]?.name;

			if (!userRole) {
				return res.status(403).json({ status: "forbidden", message: "Role not found." });
			}

			if (!allowedRoles.includes(userRole)) {
				return res.status(403).json({
					status: "forbidden",
					message: "You do not have permission to access this resource.",
				});
			}

			// All good
			next();
		} catch (error) {
			console.error(error);
			return res.status(500).json({ status: "error", message: "Server error." });
		}
	};
};

export default roleMiddleware;
