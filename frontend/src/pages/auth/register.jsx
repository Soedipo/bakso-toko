import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SideNav } from "../../components/SideNav";
import { RegisterSchema } from "../../constants/schema";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { ConfirmModal } from "../../components/ConfirmModal";
import { notify } from "../../libs/notify";

const Register = () => {
	const [loading, setLoading] = useState();
	const [onConfirm, setOnConfirm] = useState();

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm({
		resolver: zodResolver(RegisterSchema),
	});

	const onSubmit = async (data) => {
		try {
			setLoading(true);

			const { data: res } = await api.post("/auth/register", data);

			if (res?.user) {
				notify({ mode: "success", description: "Registered successfully" });
				reset();
			}
		} catch (error) {
			setLoading(false);
			notify({ mode: "error", description: error?.response?.data?.message || error.message });
		} finally {
			setLoading(false);
		}
	};

	const confirmModal = {
		title: "Confirmation",
		description: "Are you sure you want to add a new user?",
		confirmCallback: () => {
			setOnConfirm(false);
		},
		cancelCallback: () => {
			setOnConfirm(false);
		},
	};

	return (
		<>
			<div className="flex flex-col items-center justify-center h-full w-full text-white">
				<div className="bg-zinc-800 p-6 rounded-md w-full max-w-xl">
					<h1 className="text-2xl font-semibold mb-4">Register new member</h1>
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
						<button
							onClick={() => setOnConfirm(true)}
							type="button"
							className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded mt-2"
						>
							<LoadingSpinner loading={loading} />
							Register
						</button>
						<ConfirmModal
							title={confirmModal.title}
							confirmType="submit"
							description={confirmModal.description}
							visible={onConfirm}
							confirmCallback={confirmModal.confirmCallback}
							cancelCallback={confirmModal.cancelCallback}
						/>
					</form>
				</div>
			</div>
		</>
	);
};

export default Register;
