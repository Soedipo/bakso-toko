import React from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import useStore from "../hooks/store/useStore";

export const LinkToButton = ({
	link = "/",
	title,
	className = "",
	variant = "custom", // "navbar" or "custom"
	allowedRoles = [], // array of role names, e.g., ["admin"]
}) => {
	const location = useLocation();
	const { user, signOut } = useStore((state) => state);
	const isActive = location.pathname === link;

	const userRole = user?.role || null;

	// If allowedRoles are specified, hide if userRole not included
	if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
		return null;
	}

	const baseClasses = clsx(
		"p-2 rounded",
		variant === "navbar" &&
			clsx("hover:bg-zinc-700 transition-colors duration-150", isActive && "bg-zinc-700 text-white"),
		variant === "cashier" &&
			clsx("hover:bg-yellow-500 bg-yellow-600 transition-colors duration-150"),
		variant === "custom" && "hover:underline",
		className
	);

	return (
		<Link to={link} className={baseClasses}>
			{title}
		</Link>
	);
};
