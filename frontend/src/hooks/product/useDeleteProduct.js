import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useDeleteProduct = ({ onSuccess }) => {
	const [loading, setLoading] = useState(false);

	const deleteProduct = async (id) => {
		try {
			setLoading(true);
			await api.delete(`/product/delete/${id}`);
			notify({ mode: "success", description: "Produk berhasil dihapus" });
		} catch (error) {
			notify({
				mode: "error",
				description: "Failed to delete product: " + (error?.response?.data?.message || error.message),
			});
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
			notify({ mode: "success", description: "Product(s) deleted successfully" });
		} catch (error) {
			notify({
				mode: "error",
				description: "Failed to delete product(s): " + (error?.response?.data?.message || error.message),
			});
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			onSuccess?.();
			setLoading(false);
		}
	};

	return { deleteProduct, deleteProductBulk, loading };
};
