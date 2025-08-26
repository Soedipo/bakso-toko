import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import useStore from "../../hooks/store/useStore";
import { LoginSchema } from "../../constants/schema";
import { useEffect } from "react";
import { toast } from "sonner";
import { tr } from "zod/v4/locales";
import api from "../../libs/apiCall";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { notify } from "../../libs/notify";

const Login = () => {
	const { user, setCredentials } = useStore((state) => state);
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(LoginSchema),
	});
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		user && navigate("/");
	}, [user]);

	const onSubmit = async (data) => {
		try {
			setLoading(true);

			const { data: res } = await api.post("/auth/login", data);

			if (res?.user) {
				notify({ mode: "success", description: "Login successfully" });

				const userInfo = { ...res?.user, token: res.token };
				localStorage.setItem("user", JSON.stringify(userInfo));
				setCredentials(userInfo);

				setTimeout(() => {
					navigate("/");
				}, 1500);
			}
		} catch (error) {
			setLoading(false);
			notify({ mode: "error", description: error?.response?.data?.message || error.message });
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
				<div className="bg-zinc-800 p-6 rounded-md w-full md:max-w-md max-w-xs">
					<h1 className="text-2xl font-semibold mb-4">Login</h1>
					<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
						<button
							type="submit"
							className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded mt-2 flex items-center justify-center gap-2"
						>
							{loading ? <LoadingSpinner loading={loading} /> : "Log in"}
						</button>
					</form>
				</div>
			</div>
		</>
	);
};

export default Login;
