import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";

export const useCreatePayment = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const createPayment = async (payload, reset) => {
		try {
			setLoading(true);
			const { data } = await api.post("/payment/add-payment", payload);
			toast.success(data.message || "Payment successful");
			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || "Failed to create payment");
		} finally {
			setLoading(false);
		}
	};

	return { createPayment, loading };
};
