import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { formatCurrency, formatDate } from "../libs/utils";
import clsx from "clsx";
import { LoadingSpinner } from "./LoadingSpinner";
import useStore from "../hooks/store/useStore";

export default function Table({
	columns,
	data,
	error = "",
	loading = false,
	height = "400px",
	maxRows = 10,
	selectedIds = [],
	onSelect,
	onDelete,
	onEdit,
	onSort,
	sortKey,
	sortOrder,
	borderStyle = "",
}) {
	borderStyle = clsx(borderStyle);

	const { user } = useStore((state) => state);

	const renderByType = {
		image: (value) =>
			value ? (
				<img
					src={import.meta.env.VITE_IMAGE_URL + value + "?t=" + user?.token}
					alt="preview"
					className="h-14 md:h-24 w-14 md:w-24 object-cover rounded border border-gray-600"
				/>
			) : (
				<div className="flex items-center justify-center h-14 md:h-24 w-14 md:w-24 bg-zinc-700 rounded text-xs text-gray-400 border border-zinc-600">
					No Image
				</div>
			),
		price: (value) => <span className="text-green-500">{formatCurrency(value, "IDR")}</span>,
		number: (value) => <span>{value}</span>,
		date: (value) => <span>{formatDate?.(value)?.getFullNumeric?.()}</span>,
		checkbox: (_value, checked, onToggle) => (
			<input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" checked={checked} onChange={onToggle} />
		),
		delete: (_value, _checked, _onToggle, onDelete) => (
			<FontAwesomeIcon icon={faTrashCan} className="text-red-500 cursor-pointer" onClick={onDelete} />
		),
		edit: (_value, _checked, _onToggle, _onDelete, onEdit) => (
			<FontAwesomeIcon icon={faEdit} className="text-yellow-500 cursor-pointer" onClick={onEdit} />
		),
		text: (value) => <p className="truncate">{value}</p>,
	};

	const renderRow = (row, index, isPlaceholder = false, message = "") => {
		return (
			<div
				key={isPlaceholder ? `placeholder-${index}` : row.uuid || row.id}
				className={clsx(
					"flex items-center transition min-h-[3rem]",
					index % 2 === 0 ? "bg-zinc-800" : "bg-zinc-700",
					!isPlaceholder && "hover:bg-zinc-600 focus:ring-2 focus:ring-indigo-500"
				)}
				tabIndex={!isPlaceholder ? "0" : undefined}
			>
				{isPlaceholder ? (
					<div className="w-full text-center py-3 text-zinc-400">{message || "—"}</div>
				) : (
					columns.map(({ key, type = "text", width }) => {
						const value = row[key];
						const isSelected = selectedIds.includes(row.uuid || row.id);
						const renderFn = renderByType[type] || renderByType.text;

						const content = renderFn(
							value,
							isSelected,
							() => onSelect?.(row.uuid || row.id),
							() => onDelete?.(row.uuid || row.id),
							() => onEdit?.(row)
						);

						return (
							<div
								key={key}
								className={clsx(
									width, // ✅ matches header width
									"px-4 py-3 border-zinc-600 flex items-center overflow-hidden"
								)}
							>
								{content ?? "-"}
							</div>
						);
					})
				)}
			</div>
		);
	};

	return (
		<div className="text-xs xl:text-base">
			{/* Horizontal scroll wrapper */}
			<div className="overflow-x-auto">
				<div className={clsx(borderStyle, "inline-block min-w-full")}>
					{/* Header */}
					<div className="flex w-full border-b bg-zinc-800 sticky top-0 z-10">
						{columns.map(({ title, key, width, sortable }) => (
							<div
								key={key}
								className={clsx(
									width,
									"flex items-center px-4 py-2 font-semibold select-none",
									sortable && "cursor-pointer hover:bg-zinc-700"
								)}
								onClick={() => sortable && onSort?.(key)}
							>
								{title}
								{sortable && sortKey === key && <span className="ml-2 text-xs">{sortOrder === "asc" ? "▲" : "▼"}</span>}
							</div>
						))}
					</div>

					{/* Body with vertical scroll */}
					<div className="relative flex flex-col w-full">
						<div className="overflow-y-auto" style={{ height }}>
							{!loading && !error && data.map((row, index) => renderRow(row, index))}
							{loading && (
								<div className="flex justify-center items-center h-full text-zinc-400">
									<LoadingSpinner className="w-6 h-6" />
								</div>
							)}
							{!loading && (error || data.length === 0) && (
								<div className="flex justify-center items-center h-full text-red-400 font-semibold">
									{error || "No record found"}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
