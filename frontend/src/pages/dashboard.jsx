import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd } from "@fortawesome/free-solid-svg-icons";

import { AmountCard } from "../components/AmountCard";
import { TableColumn } from "../components/TableColumn";
import { TableRow } from "../components/TableRow";
import { paymentDashboardFields } from "../constants/payment";
import { useGetPayments, useGetPaymentSummary } from "../hooks/payment/useGetPayments";

const Dashboard = () => {
	const [selectedIds, setSelectedIds] = useState([]);
	const [filters, setFilters] = useState({
		page: 1,
		limit: 5,
		order: "desc",
		startDate: "2025-07-01", // ensure you pass these
		endDate: "2025-07-30",
	});

	const { payments, meta, loading, error } = useGetPayments(filters);
	const { summary } = useGetPaymentSummary({
		startDate: filters.startDate,
		endDate: filters.endDate,
	});

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
	};

	const columns = paymentDashboardFields.filter((field) => field.showInTable);

	const onChangeOrder = (newOrder) => {
		setFilters((prev) => ({ ...prev, order: newOrder }));
	};

	const onPageChange = (newPage) => {
		setFilters((prev) => ({ ...prev, page: newPage }));
	};

	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">Overview</h1>

			{/* Summary Cards */}
			<div className="info-container flex w-full max-w-3xl">
				<div className="flex justify-center gap-6 w-full">
					<AmountCard text="Total Sales" amount={`Rp${summary.total_sales}`} />
					<AmountCard text="Today Sales" amount={`+Rp${summary.today_sales}`} color="green" />
					<AmountCard text="Transactions" amount={summary.total_transactions} />
				</div>
			</div>

			{/* Transactions */}
			<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6 mt-8">
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-xl font-semibold text-zinc-300">Transaction List</h3>
					<button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition flex items-center gap-2">
						<FontAwesomeIcon icon={faAdd} />
						<span className="text-zinc-300"> Add Transaction</span>
					</button>
				</div>

				<div className="overflow-x-auto">
					<div className="w-full text-left border-collapse">
						<TableColumn tableColumns={columns} setOrder={onChangeOrder} />
						{loading ? (
							<p className="text-center py-4 text-zinc-400">Loading...</p>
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
							onClick={() => onPageChange(meta.page - 1)}
						>
							Previous
						</button>
						<span className="text-white">{`Page ${meta.page} of ${meta.totalPages}`}</span>
						<button
							disabled={!meta.hasNextPage}
							className="px-3 py-1 bg-gray-700 text-white rounded disabled:opacity-50"
							onClick={() => onPageChange(meta.page + 1)}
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
