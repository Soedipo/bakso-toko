import React, { useState } from "react";
import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faPlus,
	faMinus,
	faNoteSticky,
	faNotesMedical,
	faFilePen,
	faPenToSquare,
} from "@fortawesome/free-solid-svg-icons";
import { formatCurrency } from "../libs/utils";

export const CartItemCard = ({ item, onAddQty, onRemoveQty, onSetQty }) => {
	const handleQtyChange = (e) => {
		const qty = parseInt(e.target.value);
		if (!isNaN(qty) && qty >= 1) {
			onSetQty(item.id, qty);
		}
	};

	const totalPrice = formatCurrency(item.price * item.quantity, "IDR");

	return (
		<div className="flex flex-col items-center bg-gray-50 border rounded p-3 shadow-sm">
			<div className="w-full flex  bg-gray-50 p-3">
				<img
					src={import.meta.env.VITE_IMAGE_URL + item.image}
					alt={item.name}
					className="w-16 h-16 object-cover rounded mr-3"
				/>
				<div className="flex-1">
					<div className="font-medium">{item.name}</div>
					<div className="text-sm text-gray-600">{formatCurrency(item.price, "IDR")}</div>
				</div>
				<div className="flex flex-col items-end justify-between">
					<div className="flex items-center gap-2">
						<Button
							variant="danger"
							size="sm"
							onClick={() => onRemoveQty(item.id)}
							leftIcon={<FontAwesomeIcon icon={faMinus} />}
						/>
						<input
							type="text"
							value={item.quantity}
							onChange={(e) => handleQtyChange(e)}
							className="w-16 px-2 py-1 border rounded text-center"
						/>
						<Button
							variant="success"
							size="sm"
							onClick={() => onAddQty(item.id)}
							leftIcon={<FontAwesomeIcon icon={faPlus} />}
						/>
					</div>
					<div className="">
						<div className="text-md font-bold text-gray-900">{totalPrice}</div>
					</div>
				</div>
			</div>
			<div className="w-full flex items-center">
				<div className="relative w-full">
					<FontAwesomeIcon icon={faPenToSquare} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
					<input
						type="text"
						className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-400 bg-gray-50 focus:bg-white transition"
						placeholder="Add notes..."
					/>
				</div>
			</div>
		</div>
	);
};
