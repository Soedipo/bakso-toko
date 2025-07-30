import { useState } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";

export const useCreateCategory = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const addCategory = async (data, reset) => {
		try {
			setLoading(true);
			await api.post("/product/category", data);
			toast.success("Category created successfully");

			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error("Failed to create category: " + (error?.response?.data?.message || error.message));
		} finally {
			setLoading(false);
		}
	};

	return { addCategory, loading };
};
