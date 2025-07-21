import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";

export const useEditProduct = ({ onSuccess, onClose, reset }) => {
	const [loading, setLoading] = useState(false);

	const editProduct = async (id, formData) => {
		try {
			setLoading(true);

			const payload = {
				name: formData.name,
				description: formData.description,
				price: parseFloat(formData.price),
				stock_quantity: parseInt(formData.stock_quantity, 10),
				category_name: formData.category_name,
			};

			const { data: res } = await api.put(`/products/${id}`, payload);

			toast.success("Product updated successfully");
			onSuccess?.(res.data);
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || error.message);
		} finally {
			setLoading(false);
		}
	};

	return { editProduct, loading };
};
