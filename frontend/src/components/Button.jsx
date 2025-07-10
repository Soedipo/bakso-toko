import React from "react";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

export const Button = ({
	children,
	onClick,
	variant = "primary",
	size = "md",
	type = "button",
	disabled = false,
	isLoading = false,
	leftIcon = null,
	rightIcon = null,
	className = "",
	...props
}) => {
	const base =
		"inline-flex items-center justify-center font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-150";

	const variants = {
		primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
		danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
		success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
		ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-300",
	};

	const sizes = {
		sm: "px-2 py-1 text-sm",
		md: "px-4 py-2 text-base",
		lg: "px-5 py-3 text-lg",
	};

	return (
		<button
			type={type}
			onClick={onClick}
			disabled={disabled || isLoading}
			className={clsx(
				base,
				variants[variant],
				sizes[size],
				(disabled || isLoading) && "opacity-50 cursor-not-allowed",
				className
			)}
			{...props}
		>
			{isLoading ? (
				<>
					<FontAwesomeIcon icon={faSpinner} spin className="mr-2" />
					Loading...
				</>
			) : (
				<>
					{leftIcon && <span className="mr-2">{leftIcon}</span>}
					{children}
					{rightIcon && <span className="ml-2">{rightIcon}</span>}
				</>
			)}
		</button>
	);
};
