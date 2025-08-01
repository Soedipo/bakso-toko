import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../Button";
import { useNavigate } from "react-router-dom";
import { AccountBubble } from "../AccountBubble";

export default function CashierLayout({ children }) {
	const navigate = useNavigate();
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<>
			<div className="flex flex-col max-w-screen h-screen bg-gray-100">
				<header className="flex justify-between items-center px-4 py-2 bg-gray-800 text-white shadow">
					<div
						className={`flex items-center gap-2 relative rounded-e-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
							menuOpen ? "translate-x-0" : "-translate-x-[85%]"
						}`}
					>
						<Button
							variant="danger"
							size="md"
							className="rounded-xl shadow"
							onClick={() => navigate("/cashier", { replace: true })}
						>
							Cashier
						</Button>

						<Button
							variant="success"
							size="md"
							className="rounded-xl shadow"
							onClick={() => navigate("/order-list", { replace: true })}
						>
							Order List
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

					<h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold">Kasir</h1>
					<AccountBubble absoluteRight={false} />
				</header>

				{/* Main Content */}
				{children}

				<footer className="p-2 text-center text-gray-600 text-xs bg-gray-200 shadow-inner">
					© {new Date().getFullYear()} Kasir System. All rights reserved.
				</footer>
			</div>
		</>
	);
}
