import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faTrash } from "@fortawesome/free-solid-svg-icons";
import { ConfirmModal } from "../ConfirmModal";
import { TableColumn } from "../TableColumn";
import { LoadingSpinner } from "../LoadingSpinner";
import { TableRow } from "../TableRow";
import Table from "../Table";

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
	renderList, // component like <ProductList />
	renderForm, // modal form component
	showForm,
	setShowForm,
	formTitle,
	onConfirmDelete,
	setOnConfirmDelete,
	confirmDeleteModal,
}) => {
	const getHeight = () => {
		if (window.innerWidth > 1366) return "400px"; // xl
		if (window.innerWidth > 1280) return "300px"; // md
		return "500px"; // default/sm
	};
	const [tableHeight, setTableHeight] = useState(getHeight());

	useEffect(() => {
		const handleResize = () => setTableHeight(getHeight());
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">{entityName}</h1>
			<div className="w-full md:max-w-2xl lg:max-w-3xl xl:max-w-none bg-zinc-800 shadow-md rounded-lg p-6">
				{/* Header */}
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-lg xl:text-xl 2xl:text-2xl font-semibold text-zinc-200">{title}</h3>
					<div className="flex xl:text-lg gap-2">
						<button
							onClick={onCreateClick}
							className="flex items-center gap-2 py-1.5 px-2 xl:py-2 xl:px-4 rounded text-sm 2xl:text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
						>
							<FontAwesomeIcon icon={faAdd} />
							<span className="text-xs xl:text-base">Tambah {entityName}</span>
						</button>
						{selectedIds?.length > 0 && (
							<button
								className="flex items-center gap-2 py-2 px-4 rounded text-sm 2xl:text-base font-semibold text-white bg-red-600 hover:bg-red-700 transition"
								onClick={() => onDeleteClick(selectedIds)}
							>
								<FontAwesomeIcon icon={faTrash} className="text-xs xl:text-base" />
								<span className="text-xs xl:text-base">Hapus ({selectedIds.length})</span>
							</button>
						)}
					</div>
				</div>

				{/* Table */}
				{/* <div className="text-lg overflow-x-auto rounded"> */}
				<Table
					height={tableHeight}
					columns={columns}
					data={datas}
					loading={loading}
					selectedIds={selectedIds}
					onSelect={toggleSelect}
					onDelete={onDeleteClick}
					onEdit={onEditClick}
				/>
				{/* </div> */}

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
