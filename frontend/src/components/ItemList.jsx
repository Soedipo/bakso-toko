import React from "react";
import { ItemCard } from "./ItemCard";

export const ItemList = ({ items, onAdd, className = "" }) => {
	return (
		<div className={`space-y-2 ${className}`}>
			{items?.map((item) => (
				<ItemCard key={item.uuid} item={item} onAdd={onAdd} />
			))}
		</div>
	);
};
