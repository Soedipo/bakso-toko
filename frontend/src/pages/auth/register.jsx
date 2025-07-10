import React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SideNav } from "../../components/SideNav";

const RegisterSchema = z.object({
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

const Register = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(RegisterSchema),
	});

	const onSubmit = async (data) => {
		try {
			const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
			});

			const result = await res.json();

			if (!res.ok) {
				alert(result.message || "Registration failed.");
				return;
			}

			alert("Registration successful! Please log in.");
			// window.location.href = "/login"; // later Change to navigate To
		} catch (error) {
			console.error(error);
			alert("An error occurred. Please try again.");
		}
	};

	return (
		<>
			<SideNav />
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
				<div className="bg-zinc-800 p-6 rounded-md w-full max-w-md">
					<h1 className="text-2xl font-semibold mb-4">Register</h1>
					<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
						<div>
							<label>Email</label>
							<input type="email" {...register("email")} className="w-full px-3 py-2 rounded bg-gray-700 text-white" />
							{errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
						</div>
						<div>
							<label>Name</label>
							<input type="text" {...register("name")} className="w-full px-3 py-2 rounded bg-gray-700 text-white" />
							{errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
						</div>
						<div>
							<label>Username</label>
							<input
								type="text"
								{...register("username")}
								className="w-full px-3 py-2 rounded bg-gray-700 text-white"
							/>
							{errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
						</div>
						<div>
							<label>Password</label>
							<input
								type="password"
								{...register("password")}
								className="w-full px-3 py-2 rounded bg-gray-700 text-white"
							/>
							{errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
						</div>
						<div>
							<label>Role</label>
							<select className="w-full p-2 rounded bg-zinc-700" {...register("role")}>
								<option value="">Select a role</option>
								<option value="4c69d367-b5a7-4f89-a6c9-5c3ecb431428">Admin</option>
								<option value="602d013d-0685-4a75-aff3-7413c2ea3195">Cashier</option>
							</select>
							{errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
						</div>
						<button type="submit" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded mt-2">
							Register
						</button>
					</form>
				</div>
			</div>
		</>
	);
};

export default Register;
