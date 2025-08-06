import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Dot } from "recharts";
import { formatCurrency, getThisMonthDates } from "../../libs/utils";

export default function SalesLineChart() {
	const months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	];
	const thisMonthDates = getThisMonthDates();

	// Generate dummy sales data
	const salesData = thisMonthDates.map((day) => ({
		day,
		sales: parseFloat((Math.random() * 100000).toFixed(1)),
	}));

	const now = new Date();
	const currentMonth = months[now.getMonth()];
	const currentDate = now.getDate();

	// Custom formatter for large numbers
	const formatYAxis = (value) => {
		if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
		if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
		return value;
	};

	// Custom dot to highlight current date
	const renderCustomDot = (props) => {
		const { cx, cy, payload } = props;
		if (payload.day === currentDate) {
			return (
				<circle
					cx={cx}
					cy={cy}
					r={7}
					fill="#EF4444" // Red for today
					stroke="#fff"
					strokeWidth={2}
				/>
			);
		}
		return <circle cx={cx} cy={cy} r={5} fill="#4F46E5" stroke="#fff" strokeWidth={2} />;
	};

	return (
		<div className="w-full bg-white rounded-xl p-4 shadow-md">
			<h3 className="mb-4 text-lg font-semibold text-gray-800">Sales Over Time ({currentMonth})</h3>
			<div className="w-full h-48">
				<ResponsiveContainer width="100%" height="100%">
					<LineChart data={salesData}>
						<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
						<XAxis dataKey="day" tick={{ fontSize: 12, fill: "#666" }} />
						<YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12, fill: "#666" }} />
						<Tooltip formatter={(val) => formatCurrency(val, "IDR")} isAnimationActive={false} />
						{/* <Legend /> */}
						<Line type="linear" dataKey="sales" stroke="#4F46E5" strokeWidth={3} dot={renderCustomDot} />
					</LineChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
}
