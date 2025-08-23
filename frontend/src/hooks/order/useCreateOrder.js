import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";

export const useCreateOrder = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const createOrder = async (payload, reset) => {
		try {
			setLoading(true);
			const { data } = await api.post("/order/add-order", payload);
			toast.success(data.message || "Order successful");
			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || "Failed to create order");
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { createOrder, loading };
};
