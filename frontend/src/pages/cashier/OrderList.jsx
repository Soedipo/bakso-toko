import React, { useEffect, useState } from "react";
import OrderCard from "../../components/OrderCard";
import { SearchBar } from "../../components/SearchBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faSearch } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../components/Button";
import { useGetOrders } from "../../hooks/order/useGetOrders";
import { formatCurrency, formatDate } from "../../libs/utils";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import DateRangePicker from "../../components/DataRangePicker";
import { date, string } from "zod";
import { en } from "zod/v4/locales";

const dummyOrders = [
	{
		name: "Morgan Cox",
		orderId: "#910",
		type: "Takeaway",
		status: 1,
		date: formatDate("2025-08-07T07:50:22.374Z"),
		items: [
			{ name: "Vegetarian Pad Thai", qty: 1, price: 16.99 },
			{ name: "Shrimp Tacos", qty: 2, price: 19.49 },
			{ name: "Belgian Waffles", qty: 1, price: 38.98 },
			{ name: "Freshly Coffee", qty: 1, price: 11.5 },
			{ name: "Spring Rolls", qty: 1, price: 9.99 },
		],
	},
	// Add more mock orders as needed
];

function OrderList() {
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState(0);
	const [showFilter, setShowFilter] = useState(false);

	// ✅ Filters
	const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
	const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));
	const [productFilter, setProductFilter] = useState("");
	const [typeFilter, setTypeFilter] = useState("");

	const [filters, setFilters] = useState({
		page: 1,
		limit: 10,
		order: "desc",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
	});

	const resetFilters = {
		page: 1,
		limit: 10,
		order: "desc",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
	};

	const {
		orders,
		meta,
		loading,
		error,
		goToNextPage,
		goToPrevPage,
		setFilters: setOrderFilter,
	} = useGetOrders(filters);

	const [orderList, setOrderList] = useState(null);

	const onStatusChange = (orderId, newStatus) => {
		setOrderList((prevOrders) =>
			prevOrders.map((order) => (order.orderId === orderId ? { ...order, status: newStatus } : order))
		);
	};

	const onDateChange = (dates) => {
		const { startDate, endDate } = dates || {};

		setStartDate(startDate);
		setEndDate(endDate);

		// Only update filters if both start and end are provided
		if ((startDate && endDate) || (startDate === "" && endDate === "")) {
			setFilters((prev) => {
				const updated = { ...prev, startDate, endDate };
				setOrderFilter(updated); // update derived state
				return updated;
			});
		}
	};

	const formatLocalDate = (date) => {
		if (!date) return "";
		const d = new Date(date);
		const year = d.getFullYear();
		const month = String(d.getMonth() + 1).padStart(2, "0");
		const day = String(d.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	};

	useEffect(() => {
		if (!Array.isArray(orders)) {
			setOrderList([]);
			return;
		}

		const mappedOrders = orders.map((p) => ({
			orderId: p.uuid,
			orderNumber: p.order_number,
			type: p.order_type,
			status: p.order_status_id,
			total_amount: formatCurrency(p.total_amount, "IDR"),
			date: formatDate(p.createdat),
			items: p.items.map((i) => ({
				name: i.name,
				qty: i.quantity,
				price: formatCurrency(i.total_price, "IDR"),
				note: i.note,
			})),
		}));

		setOrderList(mappedOrders);
	}, [orders]);

	return (
		<>
			<main className="flex flex-col flex-1 bg-gray-100 overflow-hidden relative">
				<div className="w-full overflow-y-auto p-2 sm:p-4 lg:p-6">
					{/* Filter Bar */}
					<div className="flex flex-col gap-3 mb-4">
						{/* Top Row: Status + Search */}
						<div className="flex flex-col lg:flex-row sm:items-center justify-between gap-2">
							{/* Status Buttons */}
							<div className="flex flex-wrap gap-2">
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium ${
										statusFilter === 0 ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(0)}
								>
									All
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium ${
										statusFilter === 1 ? "bg-yellow-500 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(1)}
								>
									In-Progress
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium ${
										statusFilter === 2 ? "bg-green-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(2)}
								>
									Completed
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium ${
										statusFilter === 3 ? "bg-red-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(3)}
								>
									Cancelled
								</button>
							</div>

							{/* Search and Datepicker */}
							<div className="flex gap-2 min-w-80 items-center">
								{/* Date Range */}
								<div className="w-full min-w-56">
									<DateRangePicker startDate={startDate} endDate={endDate} onDateChange={onDateChange} />
								</div>
								<SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search Order Number" />
							</div>
						</div>

						{/* Collapsible Filter Section */}
						<details className="items-center group border rounded-lg p-3 shadow-sm bg-gray-50">
							<summary className="cursor-pointer select-none font-medium text-gray-700 flex items-center justify-between">
								<span>More Filters</span>
								<span className="text-xs text-gray-500 group-open:hidden">▼</span>
								<span className="text-xs text-gray-500 hidden group-open:inline">▲</span>
							</summary>

							<div className="my-3 flex flex-wrap gap-3">
								{/* Product Search */}
								<div className="flex-1 min-w-[150px]">
									<input
										type="text"
										placeholder="Search Product"
										value={productFilter}
										onChange={(e) => setProductFilter(e.target.value)}
										className="border rounded px-3 py-2 w-full text-sm"
									/>
								</div>

								{/* Order Type */}
								<div className="flex-1 min-w-[150px]">
									<select
										value={typeFilter}
										onChange={(e) => setTypeFilter(e.target.value)}
										className="border rounded px-2 py-2 w-full text-sm"
									>
										<option value="">All Types</option>
										<option value="dine-in">Dine-In</option>
										<option value="takeaway">Takeaway</option>
									</select>
								</div>
							</div>

							{/* Clear Filters Button */}
							<div className="flex justify-end">
								<Button
									variant="danger"
									size="sm"
									onClick={() => {
										setSearchTerm("");
										setStatusFilter(0);
										setProductFilter("");
										setTypeFilter("");
										setFilters(resetFilters);
									}}
								>
									Clear Filters
								</Button>
							</div>
						</details>
					</div>

					{/* Order grid */}
					<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
						{orderList !== null &&
							orderList
								.filter(
									(o) =>
										(statusFilter === 0 || o.status === statusFilter) &&
										(searchTerm === "" || o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())) &&
										(productFilter === "" ||
											o.items.some((item) => item.name.toLowerCase().includes(productFilter.toLowerCase()))) &&
										(typeFilter === "" || o.type.toLowerCase() === typeFilter.toLowerCase())
								)
								.map((order, idx) => <OrderCard key={idx} {...order} onStatusChange={onStatusChange} />)}
					</div>
				</div>
			</main>
		</>
	);
}

export default OrderList;
