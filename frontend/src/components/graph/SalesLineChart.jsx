import React, { useState } from "react";
import {
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Legend,
	Dot,
	Label,
} from "recharts";
import { formatCurrency, getThisMonthDates } from "../../libs/utils";
import { Button } from "../Button";
import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import { Input } from "../Input";

export default function SalesLineChart() {
	const [showFilter, setShowFilter] = useState(false);
	const [selectedFilter, setSelectedFilter] = useState("week");
	const [filters, setFilters] = useState({
		page: 1,
		limit: 10,
		order: "desc",
		startDate: "",
		endDate: new Date().toISOString().slice(0, 10),
	});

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
	const filterOptions = [
		{ value: "week", label: "This Week" },
		{ value: "month1", label: "This Month" },
		{ value: "month3", label: "Last 3 Month" },
		{ value: "year", label: "This Year" },
		{ value: "all", label: "All Year" },
	];
	// const lineFilters = {
	// 	week: { startDate: "", endDate: new Date().toISOString().slice(0, 10) },
	// 	month1: { startDate: "", endDate: new Date().toISOString().slice(0, 10) },
	// 	month3: { startDate: "", endDate: new Date().toISOString().slice(0, 10) },
	// 	year: { startDate: "", endDate: new Date().toISOString().slice(0, 10) },
	// 	all: { startDate: "", endDate: new Date().toISOString().slice(0, 10) },
	// };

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
					r={5}
					fill="#EF4444" // Red for today
					stroke="#fff"
					strokeWidth={2}
				/>
			);
		}
		return <circle cx={cx} cy={cy} r={4} fill="#4F46E5" stroke="#fff" strokeWidth={2} />;
	};

	return (
		<div className="w-full bg-white rounded-xl p-4 shadow-md">
			<div className="flex justify-between mb-2">
				<h3 className="text-lg font-semibold text-gray-800 align-middle">Sales Over Time ({currentMonth})</h3>
				<Input
					id={"line-filter"}
					className="border border-white-700 rounded px-3 py-2 bg-white text-zinc-500 placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-zinc-500"
					type="select-option"
					optionValue={selectedFilter}
					onChange={(e) => setSelectedFilter(e.target.value)}
					options={filterOptions}
				/>
			</div>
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
