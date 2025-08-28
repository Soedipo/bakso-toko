import { forwardRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faClose, faXmarkCircle } from "@fortawesome/free-solid-svg-icons";
import DatePicker from "react-datepicker";

// Custom input component
const DatePickerInput = forwardRef(({ value, onClick }, ref) => (
	<div
		onClick={onClick}
		ref={ref}
		className="flex items-center border rounded px-3 py-2 w-full cursor-pointer bg-white"
	>
		<div className={`flex w-full text-sm items-center ${value ? "text-gray-800" : "text-gray-400 justify-center"}`}>
			<FontAwesomeIcon icon={faCalendar} className="text-gray-400 mr-2" />
			{value || "Select date range"}
		</div>
	</div>
));

export default function DateRangePicker({ startDate, endDate, onDateChange }) {
	const formatLocalDate = (date) => {
		if (!date) return "";
		const d = new Date(date);
		const year = d.getFullYear();
		const month = String(d.getMonth() + 1).padStart(2, "0");
		const day = String(d.getDate()).padStart(2, "0");
		return `${year}-${month}-${day}`;
	};

	// Only render value if both startDate and endDate exist
	const getDisplayValue = () => {
		if (startDate && endDate) {
			return `${startDate} – ${endDate}`;
		}
		return "";
	};

	return (
		<DatePicker
			selectsRange
			isClearable
			startDate={startDate ? new Date(startDate) : null}
			endDate={endDate ? new Date(endDate) : null}
			onChange={(dates) => {
				const [startDate, endDate] = dates;
				onDateChange({ startDate: formatLocalDate(startDate) || "", endDate: formatLocalDate(endDate) || "" });
			}}
			customInput={<DatePickerInput value={getDisplayValue()} />}
		/>
	);
}
