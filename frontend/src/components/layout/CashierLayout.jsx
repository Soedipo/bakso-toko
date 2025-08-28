import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCashRegister, faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";
import { AccountBubble } from "../AccountBubble";
import { useMediaQuery } from "../../hooks/libs/useMediaQuery";

export default function CashierLayout({ children }) {
	const navigate = useNavigate();
	const [menuOpen, setMenuOpen] = useState(false);
	const isMd = useMediaQuery("(min-width: 768px)");

	const navLinks = [
		{ link: "/dashboard", title: "Dashboard", roles: ["admin"] },
		{ link: "/product", title: "Product", roles: ["admin"] },
		{ link: "/category", title: "Category", roles: ["admin"] },
		{ link: "/register", title: "Register Account", roles: ["admin"] },
		{ link: "/cashier", title: "Go To Cashier", roles: ["admin", "cashier"] },
	];

	return (
		<>
			<div className="flex flex-col max-w-screen h-screen bg-gray-100">
				<header className="flex justify-between items-center px-4 py-2 bg-gray-800 text-white shadow">
					{isMd ? (
						// Desktop
						<div
							className={`flex items-center gap-2 relative rounded-e-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
								menuOpen ? "translate-x-0" : "-translate-x-[85%]"
							}`}
						>
							<Button
								variant="custom"
								size="md"
								className={`rounded-xl gap-2 ${
									location.pathname === "/cashier"
										? "scale-110 bg-indigo-500 text-white"
										: "scale-95 opacity-70 bg-transparent text-inherit"
								}`}
								onClick={() => navigate("/cashier", { replace: true })}
							>
								<FontAwesomeIcon icon={faCashRegister} /> Cashier
							</Button>

							<Button
								variant="custom"
								size="md"
								className={`rounded-xl gap-2 ${
									location.pathname === "/order-list"
										? "scale-110 bg-indigo-500 text-white"
										: "scale-95 opacity-70 bg-transparent text-inherit"
								}`}
								onClick={() => navigate("/order-list", { replace: true })}
							>
								<FontAwesomeIcon icon={faClipboardList} /> Order List
							</Button>

							<Button
								variant="custom"
								base="justLayout"
								size="xxl"
								onClick={() => setMenuOpen(!menuOpen)}
								className={`w-16 h-10 z-10 -ml-2 rounded-e-2xl transition-transform duration-500 ease-out-back`}
							>
								{/* ${menuOpen ? "translate-x-0" : ""} */}
								<FontAwesomeIcon
									icon={faArrowRight}
									className={`transition-transform duration-500 ease-out ${menuOpen ? "rotate-180" : ""}`}
								/>
							</Button>
						</div>
					) : (
						// Mobile
						<div
							className={`flex items-center gap-1 relative rounded-e-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]`}
						>
							<Button
								variant="custom"
								size="custom"
								className={`w-8 px-1 py-2 text-base rounded-xl shadow transition-all duration-300 ease-in ${
									location.pathname === "/cashier"
										? "scale-110 bg-indigo-500 text-white"
										: "scale-95 opacity-70 bg-transparent text-inherit"
								}`}
								onClick={() => navigate("/cashier", { replace: true })}
							>
								<FontAwesomeIcon icon={faCashRegister} />
							</Button>

							<Button
								variant="custom"
								size="md"
								className={`w-8 px-1 py-2 text-base rounded-xl shadow transition-all duration-300 ease-in ${
									location.pathname === "/order-list"
										? "scale-110 bg-indigo-500 text-white"
										: "scale-95 opacity-70 bg-transparent text-inherit"
								}`}
								onClick={() => navigate("/order-list", { replace: true })}
							>
								<FontAwesomeIcon icon={faClipboardList} />
							</Button>
						</div>
					)}

					<h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold">Kasir</h1>
					<AccountBubble absoluteRight={false} />
				</header>

				{/* Main Content */}
				{children}

				<footer className="p-2 text-center text-gray-600 text-xs bg-gray-200 shadow-inner">
					© {new Date().getFullYear()} Pondok Jajanan. All rights reserved.
				</footer>
			</div>
		</>
	);
}
