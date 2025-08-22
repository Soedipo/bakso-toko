import React, { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCheckCircle,
	faCheckToSlot,
	faCircleDollarToSlot,
	faClose,
	faDollarSign,
	faFilter,
	faFolderClosed,
	faMoneyBillTransfer,
	faUserCheck,
	faUserTimes,
} from "@fortawesome/free-solid-svg-icons";

import { AmountCard } from "../components/AmountCard";
import { orderDashboardFields } from "../constants/order";
import { useGetOrders, useGetOrderSummary } from "../hooks/order/useGetOrders";
import { formatCurrency } from "../libs/utils";
import { LoadingSpinner } from "../components/LoadingSpinner";
import clsx from "clsx";
import SalesLineChart from "../components/graph/SalesLineChart";
import Table from "../components/Table";
import SalesByPaymentMethodPieChart from "../components/graph/SalesByPaymentMethodPieChart";

const Dashboard = () => {
	const [selectedIds, setSelectedIds] = useState([]);
	const [showFilter, setShowFilter] = useState(false);
	const [filters, setFilters] = useState({
		page: 1,
		limit: 10,
		order: "desc",
		startDate: "",
		endDate: new Date().toISOString().slice(0, 10),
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
		order_status_id: "",
		payment_method_id: "",
		cashier_name: "",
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

	const { summary, loading: loadingSummary } = useGetOrderSummary(summaryFilters);

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
	};

	const columns = orderDashboardFields.filter((field) => field.showInTable);

	const onApplyFilter = () => {
		setFilters((prev) => ({ ...prev, page: 1 }));
		setOrderFilter(filters);
		setSummaryFilters({
			startDate: filters.startDate,
			endDate: filters.endDate,
		});
		setShowFilter(false);
	};

	const onResetFilter = () => {
		setFilters(resetFilters);
		setOrderFilter(resetFilters);
		setSummaryFilters({ startDate: "", endDate: "" });
		setShowFilter(false);
	};

	const handleSort = (key) => {
		setFilters((prev) => ({
			...prev,
			order: prev.order === "asc" ? "desc" : "asc",
			sortKey: key,
		}));
	};

	const salesLineChart = useMemo(() => <SalesLineChart />, []);
	const salesByPaymentMethodPieChart = useMemo(() => <SalesByPaymentMethodPieChart />, []);

	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">Overview</h1>

			{/* Summary Cards */}
			<div className="info-container flex w-full min-w-3xl">
				<div className="flex justify-center gap-6 w-full">
					<AmountCard
						text="Total Sales"
						amount={`${formatCurrency(summary.total_sales, "IDR")}`}
						icon={faDollarSign}
						loading={loadingSummary}
					/>
					<AmountCard
						text="Total Transactions"
						amount={
							<div className="flex w-full justify-center gap-5">
								<div className="flex gap-2 items-center text-emerald-500">
									{summary.total_completed_transactions}
									<FontAwesomeIcon icon={faUserCheck} />
								</div>
								<div className="flex gap-2 items-center text-red-500">
									{summary.total_cancelled_transactions}
									<FontAwesomeIcon icon={faUserTimes} />
								</div>
							</div>
						}
						icon={faMoneyBillTransfer}
						loading={loadingSummary}
					/>
					<AmountCard
						text="Today Sales"
						amount={`${formatCurrency(summary.today_sales, "IDR")}`}
						icon={faDollarSign}
						color="green"
						loading={loadingSummary}
					/>
					<AmountCard
						text="Today Transactions"
						amount={
							<div className="flex w-full justify-center gap-5">
								<div className="flex gap-2 items-center text-emerald-500">
									{summary.today_completed_transactions}
									<FontAwesomeIcon icon={faUserCheck} />
								</div>
								<div className="flex gap-2 items-center text-red-500">
									{summary.today_cancelled_transactions}
									<FontAwesomeIcon icon={faUserTimes} />
								</div>
							</div>
						}
						icon={faMoneyBillTransfer}
						color="blue"
						loading={loadingSummary}
					/>
				</div>
			</div>

			<div className="flex flex-wrap gap-3 w-full">
				{/* Line Chart */}
				{salesLineChart}

				{/* Pie Chart */}
				{salesByPaymentMethodPieChart}
			</div>

			{/* Transactions */}
			<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6">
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
							"absolute right-0 z-10 mt-2 w-[calc(100vw-13rem)] sm:w-80 lg:w-[48rem] bg-zinc-800 border border-zinc-700 rounded-lg shadow-xl p-4 text-sm text-zinc-300 transition-all duration-300 ease-out origin-top",
							showFilter
								? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
								: "opacity-0 scale-95 -translate-y-2 pointer-events-none"
						)}
					>
						<div className={clsx("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4")}>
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
									value={filters.order_status_id || ""}
									onChange={(e) => setFilters((prev) => ({ ...prev, order_status_id: e.target.value }))}
								>
									<option value="">All</option>
									<option value="1">Pending</option>
									<option value="2">Completed</option>
									<option value="3">Cancelled</option>
								</select>
							</div>
						</div>
						{/* Buttons */}
						<div className="flex w-full gap-2 justify-end mt-3">
							<button className="bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded" onClick={onApplyFilter}>
								Apply
							</button>
							<button className="bg-zinc-600 hover:bg-zinc-700 text-white px-4 py-1 rounded" onClick={onResetFilter}>
								Reset
							</button>
						</div>
					</div>
				</div>

				{/* Table */}
				<Table
					columns={columns}
					data={orders}
					error={error}
					loading={loading}
					height="350px"
					maxRows={10}
					selectedIds={selectedIds}
					onSelect={toggleSelect}
					onDelete={() => {}}
					onEdit={() => {}}
					onSort={handleSort}
					sortKey={filters.sortKey}
					sortOrder={filters.order}
				/>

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
