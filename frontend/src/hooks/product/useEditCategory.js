import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";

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
		} finally {
			setLoading(false);
		}
	};

	return { editCategory, loading };
};
