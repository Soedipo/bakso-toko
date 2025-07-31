import clsx from "clsx";
import React from "react";

export const PaymentFilterBubble = (
	showFilter,
	setShowFilter,
	filters,
	setFilters,
	setPaymentFilter,
	setSummaryFilters
) => {
	const resetFilters = {
		page: 1,
		limit: 10,
		order: "desc",
		startDate: "",
		endDate: "",
		status: "",
		paymentMethod: "",
		cashierName: "",
	};

	return (
		<div
			className={clsx(
				"absolute right-0 z-10 mt-2 w-[calc(100vw-2rem)] sm:w-[42rem] bg-zinc-800 border border-zinc-700 rounded-lg shadow-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-zinc-300 transition-all duration-300 ease-out origin-top",
				showFilter
					? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
					: "opacity-0 scale-95 -translate-y-2 pointer-events-none"
			)}
		>
			{/* Date Range */}
			<div className="flex flex-col">
				<label className="mb-1">Start Date</label>
				<input
					type="date"
					className="bg-zinc-700 text-white rounded px-2 py-1"
					value={filters.startDate}
					onChange={(e) => setFilters((prev) => ({ ...prev, startDate: e.target.value }))}
				/>
			</div>
			<div className="flex flex-col">
				<label className="mb-1">End Date</label>
				<input
					type="date"
					className="bg-zinc-700 text-white rounded px-2 py-1"
					value={filters.endDate || ""}
					onChange={(e) => setFilters((prev) => ({ ...prev, endDate: e.target.value }))}
				/>
			</div>

			{/* Payment Method */}
			<div className="flex flex-col">
				<label className="mb-1">Payment Method</label>
				<select
					className="bg-zinc-700 text-white rounded px-2 py-1"
					value={filters.paymentMethod || ""}
					onChange={(e) => setFilters((prev) => ({ ...prev, paymentMethod: e.target.value }))}
				>
					<option value="">All</option>
					<option value="cash">Cash</option>
					<option value="qris">QRIS</option>
					<option value="debit">Debit</option>
				</select>
			</div>

			{/* Status */}
			<div className="flex flex-col">
				<label className="mb-1">Status</label>
				<select
					className="bg-zinc-700 text-white rounded px-2 py-1"
					value={filters.status || ""}
					onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
				>
					<option value="">All</option>
					<option value="paid">Paid</option>
					<option value="pending">Pending</option>
				</select>
			</div>

			{/* Cashier Name */}
			<div className="sm:col-span-2 lg:col-span-1 flex flex-col">
				<label className="mb-1">Cashier Name</label>
				<input
					type="text"
					placeholder="e.g. John"
					className="bg-zinc-700 text-white rounded px-2 py-1"
					value={filters.cashierName || ""}
					onChange={(e) => setFilters((prev) => ({ ...prev, cashierName: e.target.value }))}
				/>
			</div>

			{/* Buttons */}
			<div className="sm:col-span-2 lg:col-span-1 flex items-end gap-2">
				<button
					className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded"
					onClick={() => {
						setFilters((prev) => ({ ...prev, page: 1 }));
						setPaymentFilter(filters);
						setSummaryFilters({
							startDate: filters.startDate,
							endDate: filters.endDate,
						});
						setShowFilter(false);
					}}
				>
					Apply
				</button>
				<button
					className="bg-zinc-600 hover:bg-zinc-700 text-white px-4 py-1 rounded"
					onClick={() => {
						setFilters(resetFilters);
						setPaymentFilter(resetFilters);
						setSummaryFilters({ startDate: "", endDate: "" });
						setShowFilter(false);
					}}
				>
					Reset
				</button>
			</div>
		</div>
	);
};
