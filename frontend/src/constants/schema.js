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

export const ProductSchema = z.object({
	name: z.string().min(1, "Product name is required"),
	description: z.string().optional(),
	price: z.string().min(1, "Price is required"),
	stock_quantity: z.coerce.number().min(1, "Stock quantity is required"),
	category_name: z.string().min(1, "Category is required"),
	imageFile: z.any().optional(),
});

export const CategorySchema = z.object({
	name: z.string().min(1, "Category name is required"),
});

export const PaymentTableSchema = z.object({
	id: z.number(),
	createdat: z.string(), // Date string
	totalamount: z.number(),
	totalitems: z.number().optional(),
});

export const PaymentItemSchema = z.object({
	id: z.number(),
	quantity: z.number().min(1),
	unit_price: z.number().min(0),
	total_price: z.number().min(0),
});

export const CreatePaymentSchema = z.object({
	user: z.object({ userId: z.number() }),
	paymentMethodId: z.number(),
	totalAmount: z.number().min(1),
	cartItems: z.array(PaymentItemSchema).min(1),
});
