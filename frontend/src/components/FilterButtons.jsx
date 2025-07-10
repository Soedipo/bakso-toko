import React from "react";

export const FilterButtons = ({ categories, selected, onSelect, className = "" }) => {
	return (
		<div className={`flex flex-wrap gap-2 mb-3 ${className}`}>
			{categories.map((cat) => (
				<button
					key={cat}
					onClick={() => onSelect(cat)}
					className={`px-3 py-1 rounded ${selected === cat ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
				>
					{cat}
				</button>
			))}
		</div>
	);
};
