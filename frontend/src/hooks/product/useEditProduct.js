import { useState } from "react";
import api from "../../libs/apiCall";
import { toast } from "sonner";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useEditProduct = ({ onSuccess, onClose, reset }) => {
	const [loading, setLoading] = useState(false);

	const editProduct = async (id, data) => {
		try {
			setLoading(true);
			const price = typeof data.price === "string" ? parseFloat(data.price) : data.price;
			const payload = {
				name: data.name,
				description: data.description,
				price: price,
				stock_quantity: parseInt(data.stock_quantity, 10),
				category_name: data.category_name,
			};

			const { data: res } = await api.patch(`/product/${id}`, payload);

			if (res?.data?.productId && data.imageFile.length > 0) {
				try {
					const formData = new FormData();
					formData.append("productId", id);
					formData.append("image", data.imageFile[0]);

					await api.post("/product/upload-image", formData, {
						headers: { "Content-Type": "multipart/form-data" },
					});
				} catch (imageErr) {
					notify({
						mode: "error",
						description: "Failed to upload image: " + (imageErr?.response?.data?.message || imageErr.message),
					});
					return;
				}
			}

			notify({ mode: "success", description: "Product updated successfully" });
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

	return { editProduct, loading };
};
