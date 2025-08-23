import { useState, useEffect } from "react";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import { checkAuth } from "../../libs/utils";

export const useGetOrders = (initialFilters = {}) => {
	const [filters, setFilters] = useState(initialFilters);
	const [orders, setOrders] = useState([]);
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
		const fetchOrders = async () => {
			try {
				setLoading(true);
				setError(null);

				const params = new URLSearchParams(filters).toString();
				const { data } = await api.get(`/order?${params}`);

				setOrders(data.data || []);
				setMeta(data.pagination || {});
			} catch (err) {
				const msg = err?.response?.data?.message || "Failed to fetch orders.";
				toast.error(msg);
				setError(msg);
			} finally {
				setLoading(false);
			}
		};

		fetchOrders();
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
		orders,
		meta,
		loading,
		error,
		setFilters,
		goToNextPage,
		goToPrevPage,
		setPage,
	};
};

// Fetch detail of a single order by ID
export const useGetOrderDetail = (orderId) => {
	const [order, setOrder] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchOrderDetail = async () => {
			if (!orderId) return;

			try {
				setLoading(true);
				const { data } = await api.get(`/order/${orderId}`);

				if (data?.status === "success") {
					setOrder(data.data);
				} else {
					toast.error("Order not found.");
				}
			} catch (err) {
				toast.error(err?.response?.data?.message || "Failed to fetch order detail.");
			} finally {
				setLoading(false);
			}
		};

		fetchOrderDetail();
	}, [orderId]);

	return { order, loading };
};

export const useGetOrderSummary = (filters = {}) => {
	const [summary, setSummary] = useState({
		total_sales: "0",
		total_transactions: "0",
		total_completed_transactions: "0",
		total_cancelled_transactions: "0",
		today_sales: "0",
		today_transactions: "0",
		today_completed_transactions: "0",
		today_cancelled_transactions: "0",
		filtered_sales: "0",
		filtered_transactions: "0",
	});
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchSummary = async () => {
			try {
				setLoading(true);

				const params = new URLSearchParams(filters).toString();
				const { data } = await api.get(`/analytics/sales/summary?${params}`);

				if (data?.success) {
					setSummary(data.data);
				} else {
					toast.error("Summary fetch unsuccessful");
				}
			} catch (error) {
				toast.error(`Failed to fetch summary: ${error}`);
				checkAuth(error?.response?.data?.status || error.status);
			} finally {
				setLoading(false);
			}
		};

		fetchSummary();
	}, [filters.startDate, filters.endDate]);

	return { summary, loading };
};

export const useGetOrderSalesChartData = (filter = "week") => {
	const [chartData, setChartData] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchChartData = async () => {
			try {
				setLoading(true);

				// send filter param to API
				const { data } = await api.get(`/analytics/sales/by-date/linechart?filter=${filter}`);

				if (data?.success) {
					// normalize response into array of { key, value }
					const formatted = data.data.map((entry) => {
						const [key, value] = Object.entries(entry)[0];
						return { key: Number(key), value };
					});
					setChartData(formatted);
				} else {
					toast.error("Chart fetch unsuccessful");
				}
			} catch (error) {
				toast.error(`Failed to fetch chart data: ${error}`);
				checkAuth(error?.response?.data?.status || error.status);
			} finally {
				setLoading(false);
			}
		};

		fetchChartData();
	}, [filter]);

	return { chartData, loading };
};

export const useGetOrderSalesByPaymentMethodPieChartData = (filter = "", startDate = "", endDate = "") => {
	const [chartData, setChartData] = useState([]);
	const [loading, setLoading] = useState(true);

	startDate = startDate !== "" ? `startDate=${startDate}` : "";
	endDate = endDate !== "" ? `&endDate=${endDate}` : "";

	useEffect(() => {
		const fetchChartData = async () => {
			try {
				setLoading(true);

				// send filter param to API
				const { data } = await api.get(
					`/analytics/sales/by-method/piechart?filter=${filter}${filter === "" ? "" : "&"}${startDate}${endDate}`
				);

				if (data?.success) {
					// normalize response into array of { key, value }
					setChartData(data.data);
				} else {
					toast.error("Chart fetch unsuccessful");
				}
			} catch (error) {
				toast.error(`Failed to fetch chart data: ${error}`);
				checkAuth(error?.response?.data?.status || error.status);
			} finally {
				setLoading(false);
			}
		};

		fetchChartData();
	}, [filter, startDate, endDate]);

	return { chartData, loading };
};
