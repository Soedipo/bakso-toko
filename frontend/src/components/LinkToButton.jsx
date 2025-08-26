import React from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import useStore from "../hooks/store/useStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const LinkToButton = ({
	link = "/",
	title,
	className = "",
	variant = "custom", // "navbar" or "custom"
	allowedRoles = [], // array of role names, e.g., ["admin"]
	icon = null, // icon consist of name & color e.g., {name: "icon-name", color: "icon-color"}
	onClick,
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
		variant === "cashier" && clsx("hover:bg-yellow-500 bg-yellow-600 transition-colors duration-150"),
		variant === "accountBubble" &&
			clsx("flex items-center gap-2 w-full px-4 py-2 text-left text-sm hover:bg-zinc-100 text-blue-700"),
		variant === "custom" && "hover:underline",
		className
	);

	return (
		<>
			<Link to={link} className={baseClasses} onClick={onClick}>
				{icon && <FontAwesomeIcon icon={icon.name} className={`${icon.color}`} />}
				{title}
			</Link>
		</>
	);
};
