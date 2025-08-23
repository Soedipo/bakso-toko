import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";

export const useDeleteProduct = ({ onSuccess }) => {
	const [loading, setLoading] = useState(false);

	const deleteProduct = async (id) => {
		try {
			setLoading(true);
			await api.delete(`/product/delete/${id}`);
			toast.success("Product deleted successfully");
		} catch (error) {
			toast.error("Failed to delete product: " + (error?.response?.data?.message || error.message));
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			onSuccess?.();
			setLoading(false);
		}
	};

	const deleteProductBulk = async (ids) => {
		try {
			setLoading(true);
			await api.delete(`/product/delete-bulk`, {
				data: { ids },
			});
			toast.success("Product(s) deleted successfully");
		} catch (error) {
			toast.error("Failed to delete product(s): " + (error?.response?.data?.message || error.message));
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			onSuccess?.();
			setLoading(false);
		}
	};

	return { deleteProduct, deleteProductBulk, loading };
};
