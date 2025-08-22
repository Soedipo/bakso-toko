import React from "react";
import { Button } from "./Button";
import { formatCurrency } from "../libs/utils";

export const ItemCard = ({ item, onAdd, className = "" }) => {
	return (
		<div
			className={`flex flex-col sm:flex-row items-start gap-3 sm:gap-4 bg-white border rounded-xl p-3 sm:p-4 shadow hover:shadow-md transition ${className}`}
		>
			{item.image ? (
				<img
					src={import.meta.env.VITE_IMAGE_URL + item.image}
					alt={item.name}
					className="w-full sm:w-24 h-24 sm:h-24 object-cover rounded-lg border"
				/>
			) : (
				<div className="flex items-center justify-center w-full sm:w-24 h-24 sm:h-24 object-cover rounded-lg border text-xs bg-zinc-300 text-gray-400 border-zinc-200">
					No Image
				</div>
			)}
			<div className="flex flex-col flex-1 overflow-hidden">
				<div className="text-base font-semibold text-gray-900 truncate">{item.name}</div>
				<div className="text-sm text-gray-500 line-clamp-2 mb-1">{item.description}</div>
				<div className="text-sm font-medium text-green-700 mb-2">{formatCurrency(item.price, "IDR")}</div>
				<div className="mt-auto">
					<Button variant="success" size="sm" onClick={() => onAdd(item)}>
						Add
					</Button>
				</div>
			</div>
		</div>
	);
};
