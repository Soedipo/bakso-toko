import React, { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { formatCurrency } from "../../libs/utils";
import { Input } from "../Input";
import { useGetOrderSalesByPaymentMethodPieChartData } from "../../hooks/order/useGetOrders";
import { LoadingSpinner } from "../LoadingSpinner";

export default function SalesByPaymentMethodPieChart() {
	const [selectedFilter, setSelectedFilter] = useState("week");

	// ✅ Use the hook
	const { chartData, loading } = useGetOrderSalesByPaymentMethodPieChartData(selectedFilter);

	const filterOptions = [
		{ value: "today", label: "Today" },
		{ value: "week", label: "This Week" },
		{ value: "month", label: "This Month" },
		{ value: "year", label: "This Year" },
	];

	const COLORS = [
		"#FACC15", // Yellow
		"#10B981", // Emerald
	];

	// Map API response into recharts format
	var formattedData = Object.entries(chartData).map(([method, value], i) => ({
		method: String(method).toUpperCase(), // label (e.g., payment method / time period)
		value: value, // sales amount
		color: COLORS[i % COLORS.length], // cycle through colors
	}));

	const RADIAN = Math.PI / 180;
	const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
		const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
		const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
		const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

		return (
			<text x={x} y={y} fill="white" textAnchor={"middle"} dominantBaseline="central">
				{`${((percent ?? 1) * 100).toFixed(0)}%`}
			</text>
		);
	};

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
					<span className="text-center text-gray-500">
						<LoadingSpinner loading={loading} className="text-center text-gray-500 mr-2" />
						Loading chart...
					</span>
				) : (
					<ResponsiveContainer width="100%" height="100%">
						<PieChart>
							<Pie
								data={formattedData}
								nameKey="method"
								dataKey="value"
								cx="50%"
								cy="50%"
								outerRadius="70%"
								label={renderCustomizedLabel}
							>
								{formattedData.map((data, index) => (
									<Cell key={`cell-${index}`} fill={data.color} stroke="#fff" strokeWidth={0} />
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
