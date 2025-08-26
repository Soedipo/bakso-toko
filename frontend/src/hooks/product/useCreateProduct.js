import { toast } from "sonner";
import api from "../../libs/apiCall";
import { useState } from "react";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

export const useCreateProduct = ({ onSuccess, onClose } = {}) => {
	const [loading, setLoading] = useState(false);

	const addProduct = async (data, reset) => {
		try {
			setLoading(true);

			const { data: res } = await api.post("/product", data);

			if (res?.data?.productId && data.imageFile?.[0]) {
				try {
					const formData = new FormData();
					formData.append("productId", res.data.productId);
					formData.append("image", data.imageFile[0]);

					await api.post("/product/upload-image", formData, {
						headers: { "Content-Type": "multipart/form-data" },
					});

					notify({ mode: "success", description: "Product created successfully" });
				} catch (imageErr) {
					// Rollback product
					await api.delete(`/product/${res.data.productId}`);
					notify({
						mode: "error",
						description: "Failed to upload image: " + (imageErr?.response?.data?.message || imageErr.message),
					});
					checkAuth(imageErr?.response?.data?.status || imageErr.status);
					return;
				}
			}

			onSuccess?.();
			reset?.();
			onClose?.();
		} catch (error) {
			notify({ mode: "error", description: error?.response?.data?.message || error.message });
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoading(false);
		}
	};

	return { addProduct, loading };
};
