import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faTrash } from "@fortawesome/free-solid-svg-icons";
import { ConfirmModal } from "../ConfirmModal";
import { LoadingSpinner } from "../LoadingSpinner";

export const CrudListPage = ({
	title,
	entityName,
	datas,
	columns,
	loading,
	selectedIds,
	toggleSelect,
	onCreateClick,
	onEditClick,
	onDeleteClick,
	renderForm, // modal form component
	showForm,
	setShowForm,
	formTitle,
	onConfirmDelete,
	confirmDeleteModal,
}) => {
	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">{entityName}</h1>
			<div className="w-full bg-zinc-800 shadow-md rounded-lg p-6">
				{/* Header */}
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-xl 2xl:text-2xl font-semibold text-zinc-200">{title}</h3>
					<div className="flex text-lg gap-2">
						<button
							onClick={onCreateClick}
							className="flex items-center gap-2 py-2 px-4 rounded text-sm 2xl:text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
						>
							<FontAwesomeIcon icon={faAdd} />
							<span>Tambah {entityName}</span>
						</button>
						{selectedIds?.length > 0 && (
							<button
								className="flex items-center gap-2 py-2 px-4 rounded text-sm 2xl:text-base font-semibold text-white bg-red-600 hover:bg-red-700 transition"
								onClick={() => onDeleteClick(selectedIds)}
							>
								<FontAwesomeIcon icon={faTrash} />
								<span>Hapus ({selectedIds.length})</span>
							</button>
						)}
					</div>
				</div>

				{/* Table */}
				<div className="overflow-x-auto rounded-lg border border-zinc-700">
					<table className="w-full text-left text-zinc-300 border-collapse">
						<thead className="bg-zinc-800 sticky top-0">
							<tr>
								{columns.map(({ title, key, width }) => (
									<th key={key} className={`${width} px-4 py-2 text-sm font-semibold border-b border-zinc-700`}>
										{title}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{loading ? (
								<tr>
									<td colSpan={columns.length} className="text-center py-6">
										<LoadingSpinner /> Loading...
									</td>
								</tr>
							) : datas?.length > 0 ? (
								datas.map((data, index) => (
									<tr
										key={data.uuid}
										className={`transition ${index % 2 === 0 ? "bg-zinc-800" : "bg-zinc-700"} hover:bg-zinc-600`}
									>
										{columns.map(({ key, type }) => (
											<td key={key} className="px-4 py-3 border-b border-zinc-700">
												{type === "checkbox" ? (
													<input
														type="checkbox"
														checked={selectedIds.includes(data.uuid)}
														onChange={() => toggleSelect(data.uuid)}
														className="form-checkbox h-4 w-4 text-blue-600"
													/>
												) : type === "action" ? (
													<div className="flex gap-3">
														<button onClick={() => onEditClick(data)} className="text-yellow-500 hover:text-yellow-400">
															Edit
														</button>
														<button
															onClick={() => onDeleteClick([data.uuid])}
															className="text-red-500 hover:text-red-400"
														>
															Delete
														</button>
													</div>
												) : (
													data[key] || "-"
												)}
											</td>
										))}
									</tr>
								))
							) : (
								<tr>
									<td colSpan={columns.length} className="text-center py-6 text-zinc-400">
										Data not found
									</td>
								</tr>
							)}
						</tbody>
					</table>
				</div>

				{/* Delete confirm */}
				<ConfirmModal
					title={confirmDeleteModal?.title}
					description={confirmDeleteModal?.description}
					visible={onConfirmDelete}
					confirmCallback={confirmDeleteModal?.confirmCallback}
					cancelCallback={confirmDeleteModal?.cancelCallback}
				/>
			</div>

			{/* Form Modal */}
			{showForm && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm px-2">
					<div className="relative bg-zinc-800 p-6 rounded-xl shadow-lg w-full max-w-xs lg:max-w-sm xl:max-w-md 2xl:max-w-lg overflow-y-auto text-white">
						<button
							className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
							onClick={() => setShowForm(false)}
						>
							×
						</button>

						<h2 className="text-xl font-bold mb-6">{formTitle}</h2>
						{renderForm()}
					</div>
				</div>
			)}
		</>
	);
};
