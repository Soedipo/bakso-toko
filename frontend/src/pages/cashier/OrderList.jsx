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
import { faFilter, faLeftLong, faRightLong } from "@fortawesome/free-solid-svg-icons";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import { useMediaQuery } from "../../hooks/libs/useMediaQuery";

function OrderList() {
	const isMd = useMediaQuery("(min-width: 768px)");

	const [searchParams] = useSearchParams();

	// ✅ All filters in one object
	const initialFilters = {
		page: Number(searchParams.get("page")) || 1,
		limit: Number(searchParams.get("limit")) || 10,
		order: searchParams.get("order") || "desc",
		startDate: searchParams.get("startDate") || new Date().toISOString().slice(0, 10),
		endDate: searchParams.get("endDate") || new Date().toISOString().slice(0, 10),
		product_name: searchParams.get("product_name") || "",
		payment_method_id: searchParams.get("payment_method_id") || "",
		cashier_name: searchParams.get("cashier_name") || "",
		order_status_id: searchParams.get("order_status_id") || "",
		order_number: searchParams.get("order_number") || "",
		order_type_id: searchParams.get("order_type_id") || "",
	};

	const defaultFilters = {
		page: 1,
		limit: 10,
		order: "desc",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
		product_name: "",
		payment_method_id: "",
		cashier_name: "",
		order_status_id: "",
		order_number: "",
		order_type_id: "",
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

	// 🔹 Single source of truth
	const [draftFilters, setDraftFilters] = useState(initialFilters);
	const [showFilters, setShowFilters] = useState(false);
	const [startDate, setStartDate] = useState(initialFilters.startDate);
	const [endDate, setEndDate] = useState(initialFilters.endDate);

	const {
		orders,
		meta = {}, // ✅ default so safe to access
		loading,
		error,
		goToNextPage,
		goToPrevPage,
		setFilters: setOrderFilter,
	} = useGetOrders(draftFilters);

	const [orderList, setOrderList] = useState([]);

	// Drawer states for mobile filter
	const [dragStartY, setDragStartY] = useState(null);
	const [dragOffset, setDragOffset] = useState(0);

	const handlePointerDown = (e) => {
		setDragStartY(e.clientY);
	};

	const handlePointerMove = (e) => {
		if (dragStartY !== null) {
			setDragOffset(Math.max(0, e.clientY - dragStartY));
		}
	};

	const handlePointerUp = () => {
		if (dragOffset > 100) {
			setShowFilters(false);
		}
		setDragStartY(null);
		setDragOffset(0);
	};

	// ✅ Format orders for UI
	useEffect(() => {
		if (!Array.isArray(orders)) {
			setOrderList([]);
			return;
		}

		const mappedOrders = orders.map((p) => ({
			orderId: p.uuid, // use uuid consistently
			orderNumber: p.order_number,
			order_type_id: p.order_type_id,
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
		<main className="flex flex-col flex-1 bg-gray-100 overflow-hidden relative">
			<div className="flex flex-col w-full h-full overflow-y-auto p-2 sm:p-4 lg:p-6">
				<h2 className="text-lg font-semibold mb-2">List order</h2>

				{/* Filter Bar */}
				<div className="flex flex-col gap-3 drop-shadow-sm z-10 md:pb-1">
					{/* Top Row: Status + Search */}
					<div className="flex flex-col-reverse sm:flex-row justify-between gap-3">
						{/* Status Buttons */}
						<div className="flex gap-2 overflow-x-auto">
							{[
								{ id: "", label: "All", color: "bg-blue-600" },
								{ id: "1", label: "In-Progress", color: "bg-yellow-500" },
								{ id: "2", label: "Completed", color: "bg-green-600" },
								{ id: "3", label: "Cancelled", color: "bg-red-600" },
							].map((s) => (
								<button
									key={s.id}
									className={`px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap ${
										draftFilters.order_status_id === s.id ? `${s.color} text-white` : "bg-gray-100 hover:bg-gray-200"
									}`}
									onClick={() => setDraftFilters((prev) => ({ ...prev, order_status_id: s.id }))}
								>
									{s.label}
								</button>
							))}
						</div>

						{/* Search, Datepicker, and more filters */}
						<div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full sm:w-auto relative">
							<div className="w-full sm:w-auto flex flex-1 gap-2">
								{/* Date Range */}
								<div className="w-full sm:w-auto min-w-56">
									<DateRangePicker startDate={startDate} endDate={endDate} onDateChange={onDateChange} />
								</div>

								<Button
									variant="custom"
									size="custom"
									className="flex w-10 items-center gap-2 bg-gray-200 hover:bg-gray-300 active:bg-gray-400 text-gray-700 px-3 py-2 rounded-lg sm:w-auto justify-center"
									onClick={() => setShowFilters((prev) => !prev)}
								>
									<FontAwesomeIcon icon={faFilter} />
								</Button>
							</div>

							{/* Filters Dropdown Desktop Table only */}
							{isMd && showFilters && (
								<div className="absolute top-8 right-0 mt-2 w-64 bg-white border rounded-lg shadow-xl p-3 z-50">
									<SearchBar
										value={draftFilters.order_number}
										onChange={(v) => setDraftFilters((prev) => ({ ...prev, order_number: v }))}
										placeholder="Search Order Number"
										className="mb-3"
									/>

									<SearchBar
										value={draftFilters.product_name}
										onChange={(v) => setDraftFilters((prev) => ({ ...prev, product_name: v }))}
										placeholder="Search Product"
										className="mb-3"
									/>

									<div className="mb-3">
										<select
											value={draftFilters.order_type_id}
											onChange={(e) => setDraftFilters((prev) => ({ ...prev, order_type_id: e.target.value }))}
											className="border rounded px-2 py-2 w-full text-sm"
										>
											<option value="">All Order Types</option>
											<option value="1">Dine-In</option>
											<option value="2">Takeaway</option>
										</select>
									</div>

									<div className="flex justify-end gap-2">
										<Button variant="danger" size="sm" onClick={() => setDraftFilters(defaultFilters)}>
											Reset
										</Button>
										<Button
											variant="primary"
											size="sm"
											onClick={() => {
												setOrderFilter(draftFilters); // ✅ Apply here
												setShowFilters(false);
											}}
										>
											Apply
										</Button>
									</div>
								</div>
							)}
						</div>
					</div>

					{/* Pagination */}
					{meta.totalPages > 1 && (
						<div className="flex justify-center items-center mb-2 gap-3">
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

				{/* Order grid */}
				<div className="flex-1 overflow-y-auto my-1 p-2">
					{loading && (
						<div className="flex justify-center items-center h-full text-zinc-400">
							<LoadingSpinner className="w-6 h-6" />
						</div>
					)}

					{!loading && (error || orderList.length === 0) && (
						<div className="flex justify-center items-center h-full text-red-400 font-semibold">
							{error || "No record found"}
						</div>
					)}

					<div className="w-full grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 items-start">
						{!loading && orderList.map((order, idx) => <OrderCard key={order.orderId || idx} {...order} />)}
					</div>
				</div>
			</div>

			{/* Filter Drawer (Mobile only) */}
			{!isMd && (
				<>
					{showFilters && <div className="fixed inset-0 bg-black/40 z-20" onClick={() => setShowFilters(false)} />}
					<div
						className={`fixed inset-x-0 bottom-0 bg-white rounded-t-2xl shadow-lg transform transition-transform duration-300 z-30 md:hidden ${
							showFilters ? "translate-y-0" : "translate-y-full"
						}`}
						style={{
							touchAction: "none", // prevents browser scrolling interfering with drag
							transform: `translateY(${showFilters ? dragOffset + "px" : "100%"})`,
							transition: dragStartY === null ? "transform 0.4s ease" : "transform 0.05s ease",
						}}
						onPointerDown={handlePointerDown}
						onPointerMove={handlePointerMove}
						onPointerUp={handlePointerUp}
					>
						{/* Handle / Capsule */}
						<div className="flex justify-center py-3">
							<button
								onClick={() => setShowFilters(false)}
								className="w-12 h-1.5 bg-gray-400 rounded-full transition-transform active:scale-90"
							/>
						</div>

						{/* Drawer Content */}
						<div className="px-4 pb-6 space-y-4">
							<SearchBar
								value={draftFilters.order_number}
								onChange={(v) => setDraftFilters((prev) => ({ ...prev, order_number: v }))}
								placeholder="Search Order Number"
							/>

							<SearchBar
								value={draftFilters.product_name}
								onChange={(v) => setDraftFilters((prev) => ({ ...prev, product_name: v }))}
								placeholder="Search Product"
							/>

							<div>
								<select
									value={draftFilters.order_type_id}
									onChange={(e) => setDraftFilters((prev) => ({ ...prev, order_type_id: e.target.value }))}
									className="border rounded px-3 py-2 w-full text-sm"
								>
									<option value="">All Order Types</option>
									<option value="1">Dine-In</option>
									<option value="2">Takeaway</option>
								</select>
							</div>

							<div className="flex justify-end gap-2">
								<Button variant="danger" size="sm" onClick={() => setDraftFilters(defaultFilters)}>
									Reset
								</Button>
								<Button
									variant="primary"
									size="sm"
									onClick={() => {
										setOrderFilter(draftFilters); // ✅ Apply here
										setShowFilters(false);
									}}
								>
									Apply
								</Button>
							</div>
						</div>
					</div>
				</>
			)}
		</main>
	);
}

export default OrderList;
