import { faDashboard, faSignOutAlt, faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useStore from "../hooks/store/useStore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { LinkToButton } from "./LinkToButton";
import clsx from "clsx";

export const AccountBubble = ({ absoluteRight = true }) => {
	const { user, signOut } = useStore();
	const [open, setOpen] = useState(false);
	const navigate = useNavigate();
	const dropdownRef = useRef(null);
	const location = useLocation();
	const isCashier = location.pathname === "/cashier";
	const isOrderList = location.pathname === "/order-list";

	const onLogout = () => {
		signOut();
		localStorage.removeItem("user");
		navigate("/login");
	};

	useEffect(() => {
		const root = dropdownRef.current;
		if (!root) return;

		const handleOutside = (e) => {
			// Works with portals/shadow-dom too
			const path = (e.composedPath && e.composedPath()) || [];
			const clickedInside = path.includes(root) || root.contains(e.target);
			if (!clickedInside) setOpen(false);
		};

		const handleEsc = (e) => {
			if (e.key === "Escape") setOpen(false);
		};

		// pointerdown covers mouse + touch; touchstart is iOS fallback
		document.addEventListener("pointerdown", handleOutside);
		document.addEventListener("touchstart", handleOutside, { passive: true });
		document.addEventListener("keydown", handleEsc);

		return () => {
			document.removeEventListener("pointerdown", handleOutside);
			document.removeEventListener("touchstart", handleOutside);
			document.removeEventListener("keydown", handleEsc);
		};
	}, []);

	if (!user) return null;

	return (
		<div className={absoluteRight ? "absolute right-0 top-0 inline-block text-left" : "relative"} ref={dropdownRef}>
			<button
				onClick={() => setOpen(!open)}
				className="flex max-w-32 items-center gap-2 p-3 hover:opacity-80 active:opacity-65 rounded transition-opacity duration-300"
			>
				<FontAwesomeIcon icon={faUserCircle} className="text-2xl text-white" />
				<p className="font-medium text-xl text-white truncate hidden sm:block">{user.username}</p>
			</button>

			{open && (
				<div
					className={clsx(
						"absolute right-10 md:right-14 mt-1 w-40 md:w-56 origin-top-right rounded bg-white shadow-lg ring-1 ring-black ring-opacity-5",
						"z-50"
					)}
				>
					<div className="px-4 py-3">
						<p className="text-sm text-zinc-800 font-medium truncate">{user.username}</p>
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
						className="flex items-center gap-2 w-full px-4 py-2 text-left text-sm rounded-b hover:bg-zinc-100 text-red-400"
					>
						<FontAwesomeIcon icon={faSignOutAlt} className="text-red-400" />
						Log out
					</button>
				</div>
			)}
		</div>
	);
};
