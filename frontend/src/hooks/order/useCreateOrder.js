import { useState } from "react";
import api from "../../libs/apiCall";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useCreateOrder = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const createOrder = async (payload, reset) => {
		try {
			setLoading(true);
			const { data } = await api.post("/order/add-order", payload);
			notify({ mode: "success", description: data.message || "Order successful" });
			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			setError(error?.response?.data?.message || "Failed to create order");
			notify({ mode: "error", description: error?.response?.data?.message || "Failed to create order" });
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { createOrder, loading, error };
};
