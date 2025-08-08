import { pool } from "../libs/database.js";
import { comparePassword, generateToken, hashPassword } from "../libs/auth_common.js";
import { registerUserSchema, loginUserSchema } from "../libs/validationSchemas.js";

// Register
export const registerUser = async (req, res) => {
	try {
		// Validate request body
		await registerUserSchema.validate(req.body, { abortEarly: false });
		const { email, username, name, password, role } = req.body;

		// Check email, username, and role in one query
		const checkResult = await pool.query(
			`SELECT 
				(SELECT EXISTS (SELECT 1 FROM userss WHERE email = $1)) AS email_exists,
				(SELECT EXISTS (SELECT 1 FROM userss WHERE username = $2)) AS username_exists,
				(SELECT id FROM roless WHERE uuid = $3) AS role_id
			`,
			[email, username, role]
		);

		const { email_exists, username_exists, role_id } = checkResult.rows[0];
		if (email_exists) return res.status(400).json({ status: "failed", message: "Email address already exists." });
		if (username_exists) return res.status(400).json({ status: "failed", message: "Username already exists." });
		if (!role_id) return res.status(400).json({ status: "failed", message: "Role doesn't exist." });

		// Hash password and insert user
		const hashedPassword = await hashPassword(password);
		const insertResult = await pool.query({
			text: `
				INSERT INTO userss (username, name, email, password, role_id)
				VALUES ($1, $2, $3, $4, $5)
				RETURNING uuid as userId, username, email, name,
						(SELECT name FROM roless WHERE id = $5) AS role
			`,
			values: [username, name, email, hashedPassword, role_id],
		});

		return res.status(201).json({
			status: "success",
			message: "User registered successfully",
			user: insertResult.rows[0],
		});
	} catch (error) {
		if (error.name === "ValidationError") {
			return res.status(400).json({
				status: "failed",
				message: "Validation errors",
				errors: error.errors,
			});
		}
		console.error("Error during signup:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

// Login
export const loginUser = async (req, res) => {
	try {
		await loginUserSchema.validate(req.body, { abortEarly: false });
		const { username, password } = req.body;

		// Fetch user by username
		const userResult = await pool.query({
			text: `
				SELECT 
				u.uuid,
				u.username,
				u.email,
				u.password,
				r.name AS role
				FROM userss u
				LEFT JOIN roless r ON u.role_id = r.id
				WHERE u.username = $1`,
			values: [username],
		});

		if (userResult.rows.length === 0) {
			return res.status(401).json({ status: "failed", message: "Invalid username or password." });
		}

		const isMatch = await comparePassword(password, userResult.rows[0].password);
		if (!isMatch) {
			return res.status(401).json({ status: "failed", message: "Invalid username or password." });
		}

		const user = {
			userId: userResult.rows[0].uuid,
			username: userResult.rows[0].username,
			email: userResult.rows[0].email,
			role: userResult.rows[0].role,
		};

		// Generate token
		const token = generateToken(user);

		return res.status(200).json({
			status: "success",
			message: "Login successful.",
			user,
			token,
		});
	} catch (error) {
		if (error.name === "ValidationError") {
			return res.status(400).json({
				status: "failed",
				message: "Validation errors",
				errors: error.errors,
			});
		}
		console.error("Error during login:", error);
		res.status(500).json({ status: "failed", message: "Internal server error." });
	}
};
