import { faDashboard, faSignOutAlt, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useStore from "../hooks/store/useStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { LinkToButton } from "./LinkToButton";
import clsx from "clsx";

export const AccountBubble = (absoluteRight = true) => {
	const { user, signOut } = useStore();
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();
	const dropdownRef = useRef(null);
	const location = useLocation();
	const isCashier = location.pathname === "/cashier";
	const isOrderList = location.pathname === "/order-list";
	var rendered = false;

	const onLogout = () => {
		signOut();
		localStorage.removeItem("user");
		navigate("/login");
	};

	useEffect(() => {
		if (rendered) return;
		rendered = true;
		
		const handleClickOutside = (e) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
				setOpen(false);
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	if (!user) return null;

	return (
		<>
			{absoluteRight ? (
				<div className="absolute right-0 top-0 inline-block text-left" ref={dropdownRef}>
					<button
						onClick={() => setOpen(!open)}
						className="flex items-center gap-2 p-3 hover:bg-zinc-700 rounded transition-colors duration-150"
					>
						<FontAwesomeIcon icon={faUserCircle} className="text-2xl text-white" />
						<span className="font-medium text-xl text-white">{user.username}</span>
					</button>

					{open && (
						<div
							className={clsx(
								"absolute right-0 mt-2 w-56 origin-top-right rounded bg-white shadow-lg ring-1 ring-black ring-opacity-5",
								"z-50"
							)}
						>
							<div className="px-4 py-3">
								<p className="text-sm text-zinc-800 font-medium">{user.username}</p>
								{user.role && <p className="text-xs text-zinc-500 capitalize">{user.role}</p>}
							</div>
							{isCashier || isOrderList ? (
								<LinkToButton
									link="/dashboard"
									title="Go to Dashboard"
									variant="accountBubble"
									icon={{ name: faDashboard, color: "text-blue-500" }}
									allowedRoles={["admin"]}
								/>
							) : null}
							<button
								onClick={onLogout}
								className="flex items-center gap-2 w-full px-4 py-2 text-left text-sm hover:bg-zinc-100 text-red-400"
							>
								<FontAwesomeIcon icon={faSignOutAlt} className="text-red-400" />
								Log out
							</button>
						</div>
					)}
				</div>
			) : (
				<div className="relative" ref={dropdownRef}>
					<button
						onClick={() => setOpen(!open)}
						className="flex items-center gap-2 p-3 hover:bg-zinc-700 rounded transition-colors duration-150"
					>
						<FontAwesomeIcon icon={faUserCircle} className="text-2xl text-white" />
						<span className="font-medium text-xl text-white">{user.username}</span>
					</button>

					{open && (
						<div className="absolute right-0 mt-2 w-56 origin-top-right rounded bg-white shadow-lg ring-1 ring-black ring-opacity-5 z-50">
							<div className="px-4 py-3">
								<p className="text-sm text-zinc-800 font-medium">{user.username}</p>
								{user.role && <p className="text-xs text-zinc-500 capitalize">{user.role}</p>}
							</div>
							{(isCashier || isOrderList) && (
								<LinkToButton
									link="/dashboard"
									title="Go to Dashboard"
									variant="accountBubble"
									icon={{ name: faDashboard, color: "text-blue-500" }}
									allowedRoles={["admin"]}
								/>
							)}
							<button
								onClick={onLogout}
								className="flex items-center gap-2 w-full px-4 py-2 text-left text-sm hover:bg-zinc-100 text-red-400"
							>
								<FontAwesomeIcon icon={faSignOutAlt} className="text-red-400" />
								Log out
							</button>
						</div>
					)}
				</div>
			)}
		</>
	);
};
