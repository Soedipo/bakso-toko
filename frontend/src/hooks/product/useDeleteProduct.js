import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";

export const useDeleteProduct = ({ onSuccess }) => {
	const [loading, setLoading] = useState(false);

	const deleteProduct = async (id) => {
		try {
			setLoading(true);
			await api.delete(`/product/${id}`);
			toast.success("Product deleted successfully");
			onSuccess?.();
		} catch (error) {
			toast.error("Failed to delete product: " + (error?.response?.data?.message || error.message));
		} finally {
			setLoading(false);
		}
	};

	return { deleteProduct, loading };
};
