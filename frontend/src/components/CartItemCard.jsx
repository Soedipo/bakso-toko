import React from "react";
import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";

export const CartItemCard = ({ item, onAddQty, onRemoveQty, onSetQty }) => {
	return (
		<div className="flex items-center bg-gray-50 border rounded p-3 shadow-sm">
			<img
				src={import.meta.env.VITE_IMAGE_URL + item.image}
				alt={item.name}
				className="w-16 h-16 object-cover rounded mr-3"
			/>
			<div className="flex-1">
				<div className="font-medium">{item.name}</div>
				<div className="text-sm text-gray-600">Rp{item.price}</div>
			</div>
			<div className="flex items-center gap-2">
				<Button
					variant="danger"
					size="sm"
					onClick={() => onRemoveQty(item.id)}
					leftIcon={<FontAwesomeIcon icon={faMinus} />}
				/>
				<input
					type="text"
					// min="1"
					value={item.quantity}
					onChange={(e) => {
						const qty = parseInt(e.target.value);
						if (!isNaN(qty) && qty >= 1) {
							onSetQty(item.id, qty);
						}
					}}
					className="w-16 px-2 py-1 border rounded text-center"
				/>
				<Button
					variant="success"
					size="sm"
					onClick={() => onAddQty(item.id)}
					leftIcon={<FontAwesomeIcon icon={faPlus} />}
				/>
			</div>
		</div>
	);
};
