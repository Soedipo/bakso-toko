import { useState } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";

// Update order status (e.g., "complete", "cancelled")
export const useUpdateOrderStatus = () => {
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const updateStatus = async (orderId, newStatus) => {
		try {
			setLoading(true);
			setError(null);

			await api.patch(`/order/${orderId}/status`, { status: newStatus });

			toast.success(`Order marked as ${newStatus}`);
			return true;
		} catch (err) {
			const msg = err?.response?.data?.message || "Failed to update order status.";
			toast.error(msg);
			setError(msg);
			return false;
		} finally {
			setLoading(false);
		}
	};

	return { updateStatus, loading, error };
};
