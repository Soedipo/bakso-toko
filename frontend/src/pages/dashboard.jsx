import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faAdd,
	faDollarSign,
	faFilter,
	faFilterCircleDollar,
	faMoneyBillTransfer,
} from "@fortawesome/free-solid-svg-icons";

import { AmountCard } from "../components/AmountCard";
import { TableColumn } from "../components/TableColumn";
import { TableRow } from "../components/TableRow";
import { paymentDashboardFields } from "../constants/payment";
import { useGetPayments, useGetPaymentSummary } from "../hooks/payment/useGetPayments";
import { formatCurrency } from "../libs/utils";
import { LoadingSpinner } from "../components/LoadingSpinner";
import clsx from "clsx";
import SalesLineChart from "../components/graph/SalesLineChart";

const Dashboard = () => {
	const [selectedIds, setSelectedIds] = useState([]);
	const [showFilter, setShowFilter] = useState(false);
	const [filters, setFilters] = useState({
		page: 1,
		limit: 10,
		order: "desc",
		startDate: "",
		endDate: new Date().toISOString().slice(0, 10), // Format as 'YYYY-MM-DD'
	});

	const [summaryFilters, setSummaryFilters] = useState({
		startDate: filters.startDate,
		endDate: filters.endDate,
	});

	const resetFilters = {
		page: 1,
		limit: 10,
		order: "desc",
		startDate: "",
		endDate: "",
		status_id: "",
		payment_method_id: "",
		cashier_name: "",
	};

	const {
		payments,
		meta,
		loading,
		error,
		goToNextPage,
		goToPrevPage,
		setFilters: setPaymentFilter,
	} = useGetPayments(filters);
	const { summary } = useGetPaymentSummary(summaryFilters);

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
	};

	const columns = paymentDashboardFields.filter((field) => field.showInTable);

	const onChangeOrder = (newOrder) => {
		setFilters((prev) => ({ ...prev, order: newOrder }));
	};

	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">Overview</h1>

			{/* Summary Cards */}
			<div className="info-container flex w-full min-w-3xl">
				<div className="flex justify-center gap-6 w-full">
					<AmountCard text="Total Sales" amount={`${formatCurrency(summary.total_sales, "IDR")}`} icon={faDollarSign} />
					<AmountCard text="Total Transactions" amount={summary.total_transactions} icon={faMoneyBillTransfer} />
					<AmountCard
						text="Today Sales"
						amount={`${formatCurrency(summary.today_sales, "IDR")}`}
						icon={faDollarSign}
						color="green"
					/>
					<AmountCard
						text="Today Transactions"
						amount={summary.today_transactions}
						icon={faMoneyBillTransfer}
						color="blue"
					/>
				</div>
			</div>

			{/* Line Chart */}
			<SalesLineChart />

			{/* Transactions */}
			<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6 mt-8">
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-xl font-semibold text-zinc-300">Transaction List</h3>
					<button
						className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition flex items-center gap-2"
						onClick={() => setShowFilter((prev) => !prev)}
					>
						<FontAwesomeIcon icon={faFilter} />
					</button>
				</div>

				{/* Filters Bubble */}
				<div className="relative">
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
								value={filters.payment_method_id || ""}
								onChange={(e) => setFilters((prev) => ({ ...prev, payment_method_id: e.target.value }))}
							>
								<option value="">All</option>
								<option value="1">Cash</option>
								<option value="2">QRIS</option>
							</select>
						</div>

						{/* Status */}
						<div className="flex flex-col">
							<label className="mb-1">Status</label>
							<select
								className="bg-zinc-700 text-white rounded px-2 py-1"
								value={filters.status_id || ""}
								onChange={(e) => setFilters((prev) => ({ ...prev, status_id: e.target.value }))}
							>
								<option value="">All</option>
								<option value="1">Pending</option>
								<option value="2">Completed</option>
								<option value="3">Cancelled</option>
							</select>
						</div>

						{/* Cashier Name */}
						<div className="sm:col-span-2 lg:col-span-1 flex flex-col">
							<label className="mb-1">Cashier Name</label>
							<input
								type="text"
								placeholder="e.g. John"
								className="bg-zinc-700 text-white rounded px-2 py-1"
								value={filters.cashier_name || ""}
								onChange={(e) => setFilters((prev) => ({ ...prev, cashier_name: e.target.value }))}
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
				</div>

				<div className="overflow-x-auto">
					<div className="w-full text-left border-collapse">
						<TableColumn tableColumns={columns} setOrder={onChangeOrder} />
						{loading ? (
							<>
								<p className="text-center py-4 text-zinc-400">
									{" "}
									<LoadingSpinner /> Loading...
								</p>
							</>
						) : error ? (
							<p className="text-center py-4 text-red-400">{error}</p>
						) : payments.length === 0 ? (
							<p className="text-center py-4 text-zinc-400">No transactions found.</p>
						) : (
							payments.map((data, index) => (
								<TableRow
									key={data.uuid}
									rowData={data}
									columns={columns}
									index={index}
									selectedIds={selectedIds}
									onSelect={toggleSelect}
									onDelete={() => {}}
									onEdit={() => {}}
								/>
							))
						)}
					</div>
				</div>

				{/* Pagination */}
				{meta.totalPages > 1 && (
					<div className="flex justify-center items-center mt-4 gap-2">
						<button
							disabled={!meta.hasPreviousPage}
							className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
							onClick={() => goToPrevPage()}
						>
							Previous
						</button>
						<span className="text-white">{`Page ${meta.page} of ${meta.totalPages}`}</span>
						<button
							disabled={!meta.hasNextPage}
							className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
							onClick={() => goToNextPage()}
						>
							Next
						</button>
					</div>
				)}
			</div>
		</>
	);
};

export default Dashboard;
