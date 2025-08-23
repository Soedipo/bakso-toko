import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency, formatDate } from "../../libs/utils";
import { Input } from "../Input";
import { useGetOrderSalesChartData } from "../../hooks/order/useGetOrders";
import { LoadingSpinner } from "../LoadingSpinner";

export default function SalesLineChart() {
	const [selectedFilter, setSelectedFilter] = useState("week");

	// ✅ Use the hook
	const { chartData, loading } = useGetOrderSalesChartData(selectedFilter);

	const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
	const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

	const formatDateKey = (dateKey) => {
		var formatted = dateKey;

		if (selectedFilter === "week") {
			formatted = days[formatted - 1];
		} else if (selectedFilter === "month3" || selectedFilter === "year") {
			formatted = months[formatted - 1];
		}

		return formatted;
	};

	const filterOptions = [
		{ value: "week", label: "This Week" },
		{ value: "month", label: "This Month" },
		{ value: "month3", label: "Last 3 Months" },
		{ value: "year", label: "This Year" },
		{ value: "all", label: "All Year" },
	];

	const now = new Date();
	const currentFormattedDate = formatDate(now);
	const currentMonth = currentFormattedDate.getMonth();
	const currentDate = now.getDate();

	// Custom formatter for Y axis
	const formatYAxis = (value) => {
		if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
		if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
		return value;
	};

	// Highlight current day if filter = "month"
	const renderCustomDot = (props) => {
		const { cx, cy, payload } = props;
		if (selectedFilter === "month" && payload.key === currentDate) {
			return <circle cx={cx} cy={cy} r={5} fill="#EF4444" stroke="#fff" strokeWidth={2} />;
		}
		return <circle cx={cx} cy={cy} r={3} fill="#4F46E5" stroke="#fff" strokeWidth={0} />;
	};

	// Map API response into recharts format
	const formattedData = chartData.map((d) => ({
		day: formatDateKey(d.key), // x-axis key (day, month, etc.)
		sales: d.value, // sales amount
	}));

	return (
		<div className="w-full bg-white rounded-xl p-4 shadow-md">
			<div className="flex justify-between mb-2">
				<h3 className="text-lg font-semibold text-gray-800">Sales (Rp)</h3>
				<Input
					id="line-filter"
					className="border rounded px-3 py-2 bg-white text-zinc-500"
					type="select-option"
					optionValue={selectedFilter}
					onChange={(e) => setSelectedFilter(e.target.value)}
					options={filterOptions}
				/>
			</div>

			<div className="w-full h-72 sm:h-64 md:h-72 lg:h-80 flex justify-center -ml-6 items-center">
				{loading ? (
					<span className="text-center text-gray-500">
						<LoadingSpinner loading={loading} className="text-center text-gray-500 mr-2" />
						Loading chart...
					</span>
				) : (
					<ResponsiveContainer width="100%" height="100%">
						<LineChart data={formattedData}>
							<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
							<XAxis dataKey="day" tick={{ fontSize: 12, fill: "#666" }} />
							<YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12, fill: "#666" }} />
							<Tooltip formatter={(val) => formatCurrency(val, "IDR")} isAnimationActive={false} />
							<Line type="linear" dataKey="sales" stroke="#4F46E5" strokeWidth={3} dot={renderCustomDot} />
						</LineChart>
					</ResponsiveContainer>
				)}
			</div>
		</div>
	);
}
