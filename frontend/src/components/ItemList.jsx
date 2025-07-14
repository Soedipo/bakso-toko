import React from "react";
import { ItemCard } from "./ItemCard";
import { LoadingSpinner } from "./LoadingSpinner";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const ItemList = ({ items, onAdd, className = "" }) => {
	return (
		<div className={`space-y-2 ${className}`}>
			{items?.map((item) => (
				<ItemCard key={item.uuid} item={item} onAdd={onAdd} />
			))}
		</div>
	);
};
