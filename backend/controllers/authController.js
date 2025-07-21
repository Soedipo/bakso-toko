import { text } from "express";
import { pool } from "../libs/database.js";
import {
	comparePassword,
	generateToken,
	hashPassword,
	validateEmailRule,
	validatePasswordRule,
	validateUsernameRule,
} from "../libs/auth_common.js";
import { getRoleId } from "../libs/common.js";
import { validate as validateUUID } from "uuid";

export const registerUser = async (req, res) => {
	try {
		if (!req.body) {
			return res.status(400).json({
				status: "failed",
				message: "Request body is required",
			});
		}

		const { email, username, name, password, role } = req.body;

		// Validate required fields
		if (!username || !email || !name || !password || !role) {
			return res.status(400).json({
				status: "failed",
				message: "All fields are required",
			});
		}

		// Validate types
		if (
			typeof username !== "string" ||
			typeof email !== "string" ||
			typeof name !== "string" ||
			typeof password !== "string" ||
			typeof role !== "string"
		) {
			return res.status(400).json({
				status: "failed",
				message: "Invalid input types",
			});
		}

		// Validate username format
		if (!validateUsernameRule(username)) {
			return res.status(400).json({
				status: "failed",
				message: "Username must be 3-20 characters long and can only contain letters, numbers, and underscores.",
			});
		}

		// Validate email format
		if (!validateEmailRule(email)) {
			return res.status(400).json({
				status: "failed",
				message: "Invalid email format",
			});
		}

		// Validate password format
		if (!validatePasswordRule(password)) {
			return res.status(400).json({
				status: "failed",
				message:
					"Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number.",
			});
		}

		// Validate role format
		if (!validateUUID(role)) {
			return res.status(400).json({
				status: "failed",
				message: "Invalid role.",
			});
		}

		// Check if email already exists
		const emailExists = await pool.query({
			text: "SELECT EXISTS (SELECT 1 FROM userss WHERE email = $1)",
			values: [email],
		});

		if (emailExists.rows[0].exists) {
			return res.status(400).json({
				status: "failed",
				message: "Email address already exists.",
			});
		}

		// Check if username already exists
		const usernameExists = await pool.query({
			text: "SELECT EXISTS (SELECT 1 FROM userss WHERE username = $1)",
			values: [username],
		});

		if (usernameExists.rows[0].exists) {
			return res.status(400).json({
				status: "failed",
				message: "Username already exists.",
			});
		}

		// Check if role exists
		const roleExists = await pool.query({
			text: "SELECT EXISTS (SELECT 1 FROM roless WHERE uuid = $1)",
			values: [role],
		});

		if (!roleExists.rows[0].exists) {
			return res.status(400).json({
				status: "failed",
				message: "Role doesn't exists.",
			});
		}

		const role_id = await getRoleId(role);

		// Hash password
		const hashedPassword = await hashPassword(password);

		// Insert user
		const insertResult = await pool.query({
			text: `INSERT INTO userss (username, name, email, password, role_id)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING username, email, name, role_id`,
			values: [username, name, email, hashedPassword, role_id],
		});

		const createdUser = insertResult.rows[0];

		// Fetch role name separately
		const roleResult = await pool.query(`SELECT name FROM roless WHERE id = $1`, [createdUser.role_id]);

		const roleName = roleResult.rows[0]?.name || null;

		if (!createdUser) {
			return res.status(400).json({
				status: "failed",
				message: "User registration failed.",
			});
		}

		// Respond with created user info
		return res.status(201).json({
			status: "success",
			message: "User registered successfully",
			user: {
				username: createdUser.username,
				email: createdUser.email,
				name: createdUser.name,
				role: roleName,
			},
		});
	} catch (error) {
		console.error("Error during signup:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};

export const loginUser = async (req, res) => {
	try {
		const { username, password } = req.body;

		// Validate input presence
		if (!username || !password) {
			return res.status(400).json({
				status: "failed",
				message: "Username and password are required.",
			});
		}

		if (typeof username !== "string" || typeof password !== "string") {
			return res.status(400).json({
				status: "failed",
				message: "Invalid input types.",
			});
		}

		// Validate username format
		if (!validateUsernameRule(username)) {
			return res.status(400).json({
				status: "failed",
				message: "Username must be 3-20 characters long and can only contain letters, numbers, and underscores.",
			});
		}

		// Validate password format
		if (!validatePasswordRule(password)) {
			return res.status(400).json({
				status: "failed",
				message:
					"Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, and one number.",
			});
		}

		// Fetch user by username and join roless to get role name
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
			return res.status(401).json({
				status: "failed",
				message: "Invalid username or password.",
			});
		}

		const user = {
			userId: userResult.rows[0].uuid,
			username: userResult.rows[0].username,
			email: userResult.rows[0].email,
			role: userResult.rows[0].role,
		};

		// Compare password
		const isMatch = await comparePassword(password, userResult.rows[0].password);

		if (!isMatch) {
			return res.status(401).json({
				status: "failed",
				message: "Invalid username or password.",
			});
		}

		// Generate JWT token
		const token = generateToken(user);

		// Respond with user info and token
		return res.status(200).json({
			status: "success",
			message: "Login successful.",
			user: user,
			token,
		});
	} catch (error) {
		console.error("Error during login:", error);
		res.status(500).json({
			status: "failed",
			message: "Internal server error.",
		});
	}
};
