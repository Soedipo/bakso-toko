import React from "react";
import { Button } from "./Button";
import { formatCurrency } from "../libs/utils";

export const ItemCard = ({ item, onAdd }) => {
	return (
		<div className="flex items-center bg-gray-50 border rounded p-3 shadow-sm">
			<img
				src={import.meta.env.VITE_IMAGE_URL + item.image}
				alt={item.name}
				className="w-16 h-16 object-cover rounded mr-3"
			/>
			<div className="flex-1">
				<div className="font-medium">{item.name}</div>
				<div className="text-sm text-gray-600">{formatCurrency(item.price, "IDR")}</div>
			</div>
			<Button variant="success" size="sm" onClick={() => onAdd(item)}>
				Add
			</Button>
		</div>
	);
};
