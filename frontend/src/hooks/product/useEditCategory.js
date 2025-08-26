import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useEditCategory = ({ onSuccess, onClose, reset }) => {
	const [loading, setLoading] = useState(false);

	const editCategory = async (uuid, data) => {
		try {
			setLoading(true);

			const payload = {
				name: data.name,
			};

			const { data: res } = await api.patch(`/product/category/${uuid}`, payload);

			notify({ mode: "success", description: "Category updated successfully" });
			onSuccess?.(res.data);
			reset?.();
			onClose?.();
		} catch (error) {
			notify({ mode: "error", description: error?.response?.data?.message || error.message });
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { editCategory, loading };
};
