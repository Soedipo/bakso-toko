// validationSchemas.js
import * as yup from "yup";

// Reusable regex for username and password rules
const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
const passwordUppercase = /[A-Z]/;
const passwordLowercase = /[a-z]/;
const passwordNumber = /[0-9]/;

export const registerUserSchema = yup.object({
	username: yup
		.string()
		.matches(
			usernameRegex,
			"Username must be 3-20 characters long and can only contain letters, numbers, and underscores."
		)
		.required("Username is required"),
	email: yup.string().email("Invalid email format").required("Email is required"),
	name: yup.string().required("Name is required"),
	password: yup
		.string()
		.min(8, "Password must be at least 8 characters long")
		.matches(passwordUppercase, "Password must contain at least one uppercase letter")
		.matches(passwordLowercase, "Password must contain at least one lowercase letter")
		.matches(passwordNumber, "Password must contain at least one number")
		.required("Password is required"),
	role: yup.string().uuid("Invalid role UUID").required("Role is required"),
});

export const loginUserSchema = yup.object({
	username: yup
		.string()
		.matches(
			usernameRegex,
			"Username must be 3-20 characters long and can only contain letters, numbers, and underscores."
		)
		.required("Username is required"),
	password: yup
		.string()
		.min(8, "Password must be at least 8 characters long")
		.matches(passwordUppercase, "Password must contain at least one uppercase letter")
		.matches(passwordLowercase, "Password must contain at least one lowercase letter")
		.matches(passwordNumber, "Password must contain at least one number")
		.required("Password is required"),
});

export const productSchema = yup.object({
	name: yup.string().max(100).required(),
	description: yup.string().nullable(),
	price: yup.number().positive().required(),
	stock_quantity: yup.number().integer().min(0).required(),
	category_name: yup.string().required(),
});