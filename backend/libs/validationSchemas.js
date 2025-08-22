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

export const getOrderDetailSchema = yup.object({
	id: yup
		.string()
		.uuid("Invalid order UUID format")
		.required("Order ID is required"),
});

export const salesByMethodPieChartSchema = yup
	.object({
		filter: yup
			.string()
			.oneOf(["today", "week", "month", "year"], "Invalid filter. Allowed values are: today, week, month, year")
			.optional(),
		start: yup
			.date()
			.transform((value, originalValue) => (originalValue ? new Date(originalValue) : undefined))
			.optional(),
		end: yup
			.date()
			.transform((value, originalValue) => (originalValue ? new Date(originalValue) : undefined))
			.optional()
			.when("start", {
				is: (start) => !!start,
				then: (schema) => schema.required("end date is required when start date is provided"),
			}),
	})
	.test("valid-range", "end date must be greater than or equal to start date", (values) => {
		if (values.start && values.end) {
			return values.end >= values.start;
		}
		return true;
	})
	.test("exclusive", "cannot provide both filter and start/end", (values) => {
		if (values.filter && (values.start || values.end)) {
			return false;
		}
		return true;
	});
