import React from "react";
import { Button } from "./Button";
import { formatCurrency } from "../libs/utils";
import useStore from "../hooks/store/useStore";

export const ItemCard = ({ item, onAdd, className = "" }) => {
	const { user } = useStore((state) => state);

	return (
		<div
			className={`flex w-full min-w-0 items-start gap-3 bg-white border rounded-xl p-3 shadow hover:shadow-md transition ${className}`}
		>
			{item.image ? (
				<img
					src={import.meta.env.VITE_IMAGE_URL + item.image + "?t=" + user?.token}
					alt={item.name}
					className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border"
				/>
			) : (
				<div className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-lg border text-xs bg-zinc-300 text-gray-400 border-zinc-200 shrink-0">
					No Image
				</div>
			)}
			<div className="flex flex-col flex-1 overflow-hidden">
				<div className="text-sm sm:text-base font-semibold text-gray-900 truncate">{item.name}</div>
				<div className="mb-1 text-xs sm:text-sm text-gray-500 truncate line-clamp-2">{item.description}</div>
				<div className="mb-2 text-sm font-medium text-green-700">{formatCurrency(item.price, "IDR")}</div>
				<div className="mt-auto">
					<Button variant="success" size="sm" onClick={() => onAdd(item)}>
						Add
					</Button>
				</div>
			</div>
		</div>
	);
};
