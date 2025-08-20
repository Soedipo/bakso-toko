import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { formatCurrency } from "../../libs/utils";
import { Input } from "../Input";
import { useGetOrderSalesChartData } from "../../hooks/order/useGetOrders";

export default function SalesByPaymentMethodPieChart() {
	const [selectedFilter, setSelectedFilter] = useState("week");

	// ✅ Use the hook
	const { chartData, loading } = useGetOrderSalesChartData(selectedFilter);

	const filterOptions = [
		{ value: "today", label: "Today" },
		{ value: "week", label: "This Week" },
		{ value: "month", label: "This Month" },
		{ value: "month3", label: "Last 3 Months" },
		{ value: "year", label: "This Year" },
		{ value: "all", label: "All Year" },
	];

	// 🎨 Some example colors
	const COLORS = [
		"#4F46E5", // Indigo
		"#EF4444", // Red
		"#10B981", // Green
		"#F59E0B", // Amber
		"#3B82F6", // Blue
		"#8B5CF6", // Purple
	];

	// Map API response into recharts format
	const formattedData = chartData.map((d, i) => ({
		name: d.key, // label (e.g., payment method / time period)
		value: d.value, // sales amount
		color: COLORS[i % COLORS.length], // cycle through colors
	}));

	return (
		<div className="w-full bg-white rounded-xl p-4 shadow-md">
			<div className="flex justify-between mb-2">
				<h3 className="text-lg font-semibold text-gray-800">Total Order by Payment Method</h3>
				<Input
					id="pie-filter"
					className="border rounded px-3 py-2 bg-white text-zinc-500"
					type="select-option"
					optionValue={selectedFilter}
					onChange={(e) => setSelectedFilter(e.target.value)}
					options={filterOptions}
				/>
			</div>

			<div className="w-full h-72 sm:h-64 md:h-72 lg:h-80 flex justify-center items-center">
				{loading ? (
					<p className="text-center text-gray-500">Loading chart...</p>
				) : (
					<ResponsiveContainer width="100%" height="100%">
						<PieChart>
							<Pie
								data={formattedData}
								dataKey="value"
								nameKey="name"
								cx="50%"
								cy="50%"
								outerRadius="70%"
								label={(entry) => `${entry.name}: ${formatCurrency(entry.value, "IDR")}`}
							>
								{formattedData.map((entry, index) => (
									<Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" strokeWidth={2} />
								))}
							</Pie>
							<Tooltip formatter={(val, name) => [formatCurrency(val, "IDR"), name]} />
							<Legend />
						</PieChart>
					</ResponsiveContainer>
				)}
			</div>
		</div>
	);
}
