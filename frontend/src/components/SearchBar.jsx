import React from "react";

export const SearchBar = ({ value, onChange, className = "" }) => {
	return (
		<input
			type="text"
			placeholder="Search..."
			className={`border px-2 py-1 w-full mb-3 rounded ${className}`}
			value={value}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
};
