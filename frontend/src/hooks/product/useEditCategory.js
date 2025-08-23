import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";

export const useEditCategory = ({ onSuccess, onClose, reset }) => {
	const [loading, setLoading] = useState(false);

	const editCategory = async (uuid, data) => {
		try {
			setLoading(true);

			const payload = {
				name: data.name,
			};

			const { data: res } = await api.patch(`/product/category/${uuid}`, payload);

			toast.success("Category updated successfully");
			onSuccess?.(res.data);
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || error.message);
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { editCategory, loading };
};
