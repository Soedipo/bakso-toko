import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export const SearchBar = ({ value, onChange, className = "", placeholder = "Search..." }) => {
	return (
		<div
			className={`flex items-center w-full bg-white border border-gray-300 rounded-lg shadow-sm px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 ${className}`}
		>
			<FontAwesomeIcon icon={faSearch} className="text-gray-500 mr-2" />
			<input
				type="text"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder={placeholder}
				className="w-full outline-none text-sm placeholder-gray-400"
			/>
		</div>
	);
};
