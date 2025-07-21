import { toast } from "sonner";
import api from "../../libs/apiCall";
import { useState } from "react";

export const useCreateProduct = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const addProduct = async (data, reset) => {
		try {
			setLoading(true);

			const { data: res } = await api.post("/product/add", data);

			if (res?.data?.productId && data.imageFile?.[0]) {
				try {
					const formData = new FormData();
					formData.append("productId", res.data.productId);
					formData.append("image", data.imageFile[0]);

					await api.post("/product/upload-image", formData, {
						headers: { "Content-Type": "multipart/form-data" },
					});

					toast.success("Product created successfully");
				} catch (imageErr) {
					// Rollback product
					await api.delete(`/product/delete/${res.data.productId}`);
					toast.error("Failed to upload image: " + (imageErr?.response?.data?.message || imageErr.message));
					return;
				}
			}

			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || error.message);
		} finally {
			setLoading(false);
		}
	};

	return { addProduct, loading };
};
