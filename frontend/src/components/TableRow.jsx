import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrashCan } from "@fortawesome/free-solid-svg-icons";

const renderByType = {
	image: (value, _checked, _onToggle) =>
		value ? (
			<img
				src={`${import.meta.env.VITE_IMAGE_URL + value}`}
				alt="preview"
				className="h-20 w-20 object-cover rounded-lg border border-gray-600 shadow text-xs text-gray-400"
			/>
		) : (
			<div className="flex items-center justify-center h-20 w-20 bg-zinc-700 rounded-lg text-xs text-gray-400 border border-zinc-600">
				No Image
			</div>
		),
	price: (value) => (
		<span className="text-green-500">
			{new Intl.NumberFormat("id-ID", {
				style: "currency",
				currency: "IDR",
				minimumFractionDigits: 2,
				maximumFractionDigits: 2,
			}).format(value)}
		</span>
	),

	number: (value) => <span>{value}</span>,
	date: (value) =>
		new Date(value).toLocaleString("id-ID", {
			day: "2-digit",
			month: "2-digit",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		}),
	checkbox: (_value, checked, onToggle) => (
		<input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" checked={checked} onChange={onToggle} />
	),
	delete: (_value, _checked, _onToggle, onDelete) => (
		<FontAwesomeIcon icon={faTrashCan} className="text-red-500 cursor-pointer" onClick={onDelete} />
	),
	edit: (_value, _checked, _onToggle, onEdit) => (
		<FontAwesomeIcon icon={faEdit} className="text-yellow-500 cursor-pointer" onClick={onEdit} />
	),
	text: (value) => <span>{value}</span>,
};

export const TableRow = ({ rowData, columns, index, selectedIds = [], onSelect, onDelete, onEdit }) => {
	const isSelected = selectedIds.includes(rowData.uuid || rowData.id); // depends on your key

	return (
		<div
			key={rowData.uuid || rowData.id}
			className={`flex items-center transition ${index % 2 === 0 ? "bg-zinc-800" : "bg-zinc-700"} hover:bg-zinc-600`}
		>
			{columns.map(({ key, type = "text", width }) => {
				const value = rowData[key];

				const renderFn = renderByType[type] || renderByType.text;
				const content = renderFn(
					value,
					isSelected,
					() => onSelect?.(rowData.uuid || rowData.id),
					() => onDelete?.(rowData.uuid || rowData.id),
					() => onEdit?.(rowData.uuid || rowData.id),
				);

				return (
					<div key={key} className={`${width} px-4 py-3 border-zinc-600 flex items-center`}>
						{content ?? "-"}
					</div>
				);
			})}
		</div>
	);
};
