import { useState } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useCreateCategory = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const addCategory = async (data, reset) => {
		try {
			setLoading(true);
			await api.post("/product/category", data);
			notify({ mode: "success", description: "Category created successfully" });
			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			notify({
				mode: "error",
				description: "Failed to create category: " + (error?.response?.data?.message || error.message),
			});
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { addCategory, loading };
};
