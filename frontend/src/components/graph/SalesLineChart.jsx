import * as React from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { getThisMonthDates } from "../../libs/utils";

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
	const salesData = thisMonthDates.map(() => parseFloat((Math.random() * 100000).toFixed(1)));

	const now = new Date();
	const currentMonth = months[now.getMonth()];
	const currentDate = now.getDate();

	// Get index of today's date in xAxis
	const todayIndex = thisMonthDates.indexOf(currentDate);

	return (
		<div className="w-full h-[350px] bg-white rounded-xl p-4 shadow-md">
			<h3 className="mb-4 text-lg font-semibold text-gray-800">Sales Over Time ({currentMonth})</h3>
			<LineChart
				xAxis={[
					{
						id: "x-axis",
						data: thisMonthDates,
						scaleType: "point",
						label: "Days",
						tickLabelStyle: { fontSize: 12, fill: "#666" },
						lineStyle: { stroke: "#e5e7eb" },
					},
				]}
				yAxis={[
					{
						tickLabelStyle: { fontSize: 12, fill: "#666" },
						valueFormatter: (value) => {
							if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
							if (value >= 1000) return `${(value / 1000).toFixed(1)}k`;
							return value;
						},
					},
				]}
				series={[
					{
						label: "Rp",
						curve: "linear",
						data: salesData,
						color: "#4F46E5",
						point: {
							radius: (pointIndex) => (pointIndex === todayIndex ? 7 : 5),
							fill: (pointIndex) => (pointIndex === todayIndex ? "#EF4444" : "#4F46E5"), // red for today
							borderWidth: 2,
							borderColor: "#fff",
						},
					},
				]}
				axisHighlight={{ x: "band" }}
				highlightedAxis={[
					{
						axisId: "x-axis",
						dataIndex: Number(todayIndex),
					},
				]}
				grid={{ horizontal: true, vertical: false }}
				slotProps={{
					legend: {
						labelStyle: { fontSize: 12, fill: "#555" },
					},
				}}
				sx={{
					"& .MuiLineElement-root": { strokeWidth: 3 },
					"& .MuiMarkElement-root": {
						transition: "r 0.2s ease",
						"&:hover": { r: 8 },
					},
				}}
				height={280}
			/>
		</div>
	);
}
