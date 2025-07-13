import { useNavigate } from "react-router-dom";
import { LinkToButton } from "./LinkToButton";
import useStore from "../hooks/store/useStore";
import { AccountBubble } from "./AccountBubble";

export const SideNav = () => {
	const navigate = useNavigate();
	const { user, signOut } = useStore((state) => state);

	const onLogout = () => {
		signOut();
		localStorage.removeItem("user");
	};

	return (
		<>
			<AccountBubble />
			<div className="side-nav fixed left-0 top-0 bg-zinc-800 text-white w-64 h-screen p-4">
				<h2 className="text-xl font-bold mb-4">Administrator Page</h2>
				<ul className="flex flex-col gap-2">
					<LinkToButton link="/dashboard" title="Dashboard" variant="navbar" allowedRoles={["admin"]} />
					<LinkToButton link="/product" title="Product" variant="navbar" allowedRoles={["admin"]} />
					<LinkToButton link="/register" title="Register Account" variant="navbar" allowedRoles={["admin"]} />
					<LinkToButton link="/cashier" title="Go To Cashier" variant="cashier" allowedRoles={["admin", "cashier"]} />
				</ul>
			</div>
		</>
	);
};
