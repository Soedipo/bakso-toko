const DateRangePicker = ({ startDate, endDate, onChange }) => {
	return (
		<div className="flex items-center gap-2 text-sm">
			<input
				type="date"
				value={startDate}
				onChange={(e) => onChange(e.target.value, endDate)}
				className="bg-zinc-700 text-white px-2 py-1 rounded"
			/>
			<span className="text-zinc-400">to</span>
			<input
				type="date"
				value={endDate}
				onChange={(e) => onChange(startDate, e.target.value)}
				className="bg-zinc-700 text-white px-2 py-1 rounded"
			/>
		</div>
	);
};

export default DateRangePicker;
