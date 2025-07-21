import React from "react";
import { TableRow } from "./TableRow";
import { productFields } from "../constants/product";

export const ProductList = ({ products, selectedIds, toggleSelect, handleDelete, handleEdit }) => {
	const tableColumns = productFields.filter((f) => f.showInTable);

	return products.map((product, index) => (
		<TableRow
			key={product.uuid}
			rowData={product}
			columns={tableColumns}
			index={index}
			selectedIds={selectedIds}
			onSelect={toggleSelect}
			onDelete={handleDelete}
			onEdit={handleEdit}
		/>
	));
};
