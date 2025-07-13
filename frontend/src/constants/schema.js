import * as z from "zod";

export const RegisterSchema = z.object({
	email: z.string({ required_error: "Email is required" }).email({ message: "Invalid email address" }),
	username: z.string({ required_error: "Username is required" }).min(3, "Username must be at least 3 characters"),
	name: z.string({ required_error: "Name is required" }),
	password: z
		.string({ required_error: "Password is required" })
		.min(8, "Password must be at least 8 characters")
		.regex(/[A-Z]/, "Must contain an uppercase letter")
		.regex(/[a-z]/, "Must contain a lowercase letter")
		.regex(/[0-9]/, "Must contain a number"),
	role: z.string({ required_error: "Role is required" }),
});

export const LoginSchema = z.object({
	username: z.string({ required_error: "Username is required" }).min(3, "Username must be at least 3 characters"),
	password: z
		.string({ required_error: "Password is required" })
		.min(8, "Password must be at least 8 characters")
		.regex(/[A-Z]/, "Must contain an uppercase letter")
		.regex(/[a-z]/, "Must contain a lowercase letter")
		.regex(/[0-9]/, "Must contain a number"),
});
