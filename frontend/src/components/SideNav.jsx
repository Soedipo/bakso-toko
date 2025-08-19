import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LinkToButton } from "./LinkToButton";
import useStore from "../hooks/store/useStore";
import { AccountBubble } from "./AccountBubble";
import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

export const SideNav = () => {
	const navigate = useNavigate();
	const { user, signOut } = useStore((state) => state);
	const [mobileOpen, setMobileOpen] = useState(false);

	const onLogout = () => {
		signOut();
		localStorage.removeItem("user");
	};

	const toggleMobile = () => setMobileOpen((prev) => !prev);

	const navLinks = [
		{ link: "/dashboard", title: "Dashboard", roles: ["admin"] },
		{ link: "/product", title: "Product", roles: ["admin"] },
		{ link: "/category", title: "Category", roles: ["admin"] },
		{ link: "/register", title: "Register Account", roles: ["admin"] },
		{ link: "/cashier", title: "Go To Cashier", roles: ["admin", "cashier"] },
	];

	return (
		<>
			<AccountBubble />
			{/* Mobile Burger */}
			<div
				className={clsx(
					"lg:hidden text-white text-2xl absolute left-0 top-0 inline-block text-left",
					mobileOpen && "hidden" // inside sidebar
				)}
			>
				<button
					onClick={toggleMobile}
					className="flex items-center gap-2 p-3 hover:bg-zinc-700 rounded transition-colors duration-150"
				>
					{!mobileOpen && <FontAwesomeIcon icon={faBars} />}
				</button>
			</div>

			{/* Sidebar */}
			<div
				className={clsx(
					"fixed top-0 left-0 h-screen p-4 bg-zinc-800 text-white transition-transform duration-300 z-40",
					"lg:translate-x-0 lg:w-52 2xl:w-64",
					mobileOpen ? "translate-x-0 w-64" : "-translate-x-full w-64"
				)}
			>
				{/* Close button */}
				<div className={clsx("lg:hidden text-white text-2xl absolute top-4 right-4 z-50")}>
					<button onClick={toggleMobile}>
						<FontAwesomeIcon icon={faTimes} />
					</button>
				</div>

				<h2 className={clsx("font-bold mb-4", "2xl:text-xl")}>Administrator</h2>
				<ul className="flex flex-col gap-2">
					{navLinks.map((nav) => (
						<LinkToButton
							key={nav.link}
							link={nav.link}
							title={nav.title}
							variant={nav.title === "Go To Cashier" ? "cashier" : "navbar"}
							allowedRoles={nav.roles}
							onClick={() => setMobileOpen(false)} // close on mobile click
						/>
					))}
					<li>
						<button onClick={onLogout} className="w-full text-left px-2 py-1 rounded hover:bg-zinc-700">
							Logout
						</button>
					</li>
				</ul>
			</div>

			{/* Optional overlay when mobile menu open */}
			{mobileOpen && <div onClick={toggleMobile} className="fixed inset-0 bg-black/50 lg:hidden z-30"></div>}
		</>
	);
};
