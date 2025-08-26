import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useDeleteCategory = ({ onSuccess }) => {
	const [loading, setLoading] = useState(false);

	const deleteCategory = async (uuid) => {
		try {
			setLoading(true);
			await api.delete(`/product/category/${uuid}`);
			notify({ mode: "success", description: "Kategori berhasil dihapus" });
		} catch (error) {
			notify({
				mode: "error",
				description: "Gagal menghapus kategori: " + (error?.response?.data?.message || error.message),
			});
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			onSuccess?.();
			setLoading(false);
		}
	};

	return { deleteCategory, loading };
};
