import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";

export const useGetPayments = (initialFilters = {}) => {
	const [filters, setFilters] = useState(initialFilters);
	const [payments, setPayments] = useState([]);
	const [meta, setMeta] = useState({
		page: 1,
		limit: 10,
		count: 0,
		totalCount: 0,
		totalPages: 0,
		hasNextPage: false,
		hasPreviousPage: false,
		nextPage: null,
		prevPage: null,
	});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchPayments = async () => {
			try {
				setLoading(true);
				setError(null);

				const params = new URLSearchParams(filters).toString();
				const { data } = await api.get(`/payment?${params}`);

				setPayments(data.data || []);
				setMeta(data.pagination || {});
			} catch (err) {
				const msg = err?.response?.data?.message || "Failed to fetch payments.";
				toast.error(msg);
				setError(msg);
			} finally {
				setLoading(false);
			}
		};

		fetchPayments();
	}, [JSON.stringify(filters)]);

	// Pagination handlers
	const goToNextPage = () => {
		if (meta.hasNextPage && meta.nextPage) {
			setFilters((prev) => ({ ...prev, page: meta.nextPage }));
		}
	};

	const goToPrevPage = () => {
		if (meta.hasPreviousPage && meta.prevPage) {
			setFilters((prev) => ({ ...prev, page: meta.prevPage }));
		}
	};

	const setPage = (pageNumber) => {
		setFilters((prev) => ({ ...prev, page: pageNumber }));
	};

	return {
		payments,
		meta,
		loading,
		error,
		setFilters,
		goToNextPage,
		goToPrevPage,
		setPage,
	};
};

// Fetch detail of a single payment by ID
export const useGetPaymentDetail = (paymentId) => {
	const [payment, setPayment] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchPaymentDetail = async () => {
			if (!paymentId) return;

			try {
				setLoading(true);
				const { data } = await api.get(`/payment/${paymentId}`);

				if (data?.status === "success") {
					setPayment(data.data);
				} else {
					toast.error("Payment not found.");
				}
			} catch (err) {
				toast.error(err?.response?.data?.message || "Failed to fetch payment detail.");
			} finally {
				setLoading(false);
			}
		};

		fetchPaymentDetail();
	}, [paymentId]);

	return { payment, loading };
};

export const useGetPaymentSummary = (filters = {}) => {
	const [summary, setSummary] = useState({
		total_sales: "0",
		total_transactions: "0",
		today_sales: "0",
		today_transactions: "0",
		filtered_sales: "0",
		filtered_transactions: "0",
	});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchSummary = async () => {
			try {
				setLoading(true);

				const params = new URLSearchParams(filters).toString();
				const { data } = await api.get(`/payment/summary?${params}`);

				if (data?.success) {
					setSummary(data.data);
				} else {
					toast.error("Summary fetch unsuccessful");
				}
			} catch (err) {
				toast.error(`Failed to fetch summary: ${err}`);
			} finally {
				setLoading(false);
			}
		};

		fetchSummary();
	}, [filters.startDate, filters.endDate]);

	return { summary, loading };
};
