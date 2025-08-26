import { useState } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import { checkAuth } from "../../libs/utils";
import { notify } from "../../libs/notify";

// Update order status (e.g., "complete", "cancelled")
export const useUpdateOrderStatus = () => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const updateStatus = async (orderId, newStatus) => {
		try {
			setLoading(true);
			setError(null);

			await api.patch(`/order/${orderId}/status`, { status: newStatus });

			notify({ mode: "success", description: `Order marked as ${newStatus}` });
			return true;
		} catch (err) {
			const msg = err?.response?.data?.message || "Failed to update order status.";
			notify({ mode: "error", description: msg });
			setError(msg);
			checkAuth(error?.response?.data?.status || error.status);
			return false;
		} finally {
			setLoading(false);
		}
	};

	return { updateStatus, loading, error };
};
