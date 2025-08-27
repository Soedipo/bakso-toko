import { useEffect, useState } from "react";
import OrderCard from "../../components/OrderCard";
import { SearchBar } from "../../components/SearchBar";
import { Button } from "../../components/Button";
import { useGetOrders } from "../../hooks/order/useGetOrders";
import { formatCurrency, formatDate } from "../../libs/utils";
import "react-datepicker/dist/react-datepicker.css";
import DateRangePicker from "../../components/DataRangePicker";
import { useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowCircleRight,
	faArrowRightArrowLeft,
	faArrowRightFromFile,
	faArrowsSplitUpAndLeft,
	faFilter,
	faLeftLong,
	faRightLong,
	faRightToBracket,
	faUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";

function OrderList() {
	const [searchParams, setSearchParams] = useSearchParams();
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState(0);

	// ✅ Filters
	const [showFilters, setShowFilters] = useState(false);
	const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
	const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));
	const [productFilter, setProductFilter] = useState("");
	const [typeFilter, setTypeFilter] = useState("");

	const initialFilters = {
		page: Number(searchParams.get("page")) || 1,
		limit: Number(searchParams.get("limit")) || 10,
		order: searchParams.get("order") || "desc",
		startDate: searchParams.get("startDate") || new Date().toISOString().slice(0, 10),
		endDate: searchParams.get("endDate") || new Date().toISOString().slice(0, 10),
		order_status_id: searchParams.get("order_status_id") || "",
		payment_method_id: searchParams.get("payment_method_id") || "",
		cashier_name: searchParams.get("cashier_name") || "",
	};

	const [draftFilters, setDraftFilters] = useState(initialFilters);

	const defaultFilters = {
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
	} = useGetOrders(draftFilters);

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
			setDraftFilters((prev) => {
				const updated = { ...prev, startDate, endDate };
				setOrderFilter(updated); // update derived state
				return updated;
			});
		}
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
				<div className="flex flex-col w-full h-full overflow-y-auto p-2 sm:p-4 lg:p-6">
					<h2 className="text-lg font-semibold mb-2">List order</h2>
					{/* Filter Bar */}
					<div className="flex flex-col gap-3 drop-shadow-sm z-10 md:pb-1">
						{/* Top Row: Status + Search */}
						<div className="flex flex-col lg:flex-row sm:items-center justify-between gap-3">
							{/* Status Buttons */}
							<div className="flex gap-2 overflow-x-auto">
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
										statusFilter === 0 ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(0)}
								>
									All
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
										statusFilter === 1 ? "bg-yellow-500 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(1)}
								>
									In-Progress
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
										statusFilter === 2 ? "bg-green-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(2)}
								>
									Completed
								</button>
								<button
									className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
										statusFilter === 3 ? "bg-red-600 text-white" : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setStatusFilter(3)}
								>
									Cancelled
								</button>
							</div>

							{/* Search, Datepicker, and more filters */}
							<div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full lg:w-auto relative">
								{/* Date Range */}
								<div className="w-full sm:w-auto min-w-56">
									<DateRangePicker startDate={startDate} endDate={endDate} onDateChange={onDateChange} />
								</div>

								{/* Search Order Number */}
								<div className="w-full sm:w-auto flex flex-1 gap-2">
									<div className="w-[calc(100%-2.5rem)]">
										<SearchBar value={searchTerm} onChange={setSearchTerm} placeholder="Search Order Number" />
									</div>
									<Button
										variant="custom"
										size="custom"
										className="flex w-10 items-center gap-2 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-700 px-3 py-2 rounded-lg sm:w-auto justify-center"
										onClick={() => setShowFilters((prev) => !prev)}
									>
										<FontAwesomeIcon icon={faFilter} />
										{/* <span>More</span> */}
									</Button>
								</div>

								{/* Filters Button */}
								<div className="relative">
									{/* Dropdown Panel */}
									{showFilters && (
										<div className="absolute -top-3 right-0 md:top-4 md:right-2 mt-2 w-64 bg-white border rounded-lg shadow-xl p-3 z-50">
											{/* Product Search */}
											<div className="mb-3">
												<input
													type="text"
													placeholder="Search Product"
													value={productFilter}
													onChange={(e) => setProductFilter(e.target.value)}
													className="border rounded px-3 py-2 w-full text-sm"
												/>
											</div>

											{/* Order Type */}
											<div className="mb-3">
												<select
													value={typeFilter}
													onChange={(e) => setTypeFilter(e.target.value)}
													className="border rounded px-2 py-2 w-full text-sm"
												>
													<option value="">All Order Types</option>
													<option value="dine-in">Dine-In</option>
													<option value="takeaway">Takeaway</option>
												</select>
											</div>

											{/* Clear Filters */}
											<div className="flex justify-end">
												<Button
													variant="danger"
													size="sm"
													onClick={() => {
														setSearchTerm("");
														setStatusFilter(0);
														setProductFilter("");
														setTypeFilter("");
														setDraftFilters(defaultFilters);
													}}
												>
													Clear
												</Button>
											</div>
										</div>
									)}
								</div>
							</div>
							{/* Pagination */}
							{meta.totalPages > 1 && (
								<div className="flex justify-center items-center mb-2 gap-1">
									<button
										disabled={!meta.hasPreviousPage}
										className="w-8 h-8 flex items-center justify-center bg-gray-700 text-white rounded-full disabled:opacity-50"
										onClick={() => goToPrevPage()}
									>
										<FontAwesomeIcon icon={faLeftLong} />
									</button>
									<span className="text-gray-700">{`${meta.page} of ${meta.totalPages}`}</span>
									<button
										disabled={!meta.hasNextPage}
										className="w-8 h-8 flex items-center justify-center bg-gray-700 text-white rounded-full disabled:opacity-50"
										onClick={() => goToNextPage()}
									>
										<FontAwesomeIcon icon={faRightLong} />
									</button>
								</div>
							)}
						</div>
					</div>

					{/* Order grid */}
					<div className="flex-1 overflow-y-auto my-1 p-2">
						<div className="w-full grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 items-start">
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
				</div>
			</main>
		</>
	);
}

export default OrderList;
