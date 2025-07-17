import React from "react";
import { ItemCard } from "./ItemCard";

export const ItemList = ({ items, onAdd, className = "" }) => {
	return (
		<div className={`${className}`}>
			{items?.map((item) => (
				<ItemCard key={item.uuid} item={item} onAdd={onAdd} size="lg" />
			))}
		</div>
	);
};
