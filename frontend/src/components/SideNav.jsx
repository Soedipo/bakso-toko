import { Link, useNavigate } from "react-router-dom";
import useStore from "../hooks/store/useStore";

export const SideNav = () => {
	const navigate = useNavigate();
	const { user, signOut } = useStore((state) => state);

	const onLogout = () => {
		signOut();
		localStorage.removeItem("user");
	};

	return (
		<div className="side-nav fixed left-0 top-0 bg-zinc-800 text-white w-64 h-screen p-4">
			<h2 className="text-xl font-bold mb-4">Administrator Page</h2>
			<ul className="flex flex-col gap-2">
				{/* <li className="hover:bg-zinc-700 p-2 rounded">
          <a href="#reports">Reports/Dashboard</a>
        </li> */}
				<Link to="/account" className="hover:bg-zinc-700 p-2 rounded">
					Account
				</Link>
				<Link to="/product" className="hover:bg-zinc-700 p-2 rounded">
					Product
				</Link>
				<Link to="/register" className="hover:bg-zinc-700 p-2 rounded">
					Register Account
				</Link>
				<button onClick={onLogout}>
					<Link to="/login" className="hover:bg-red-600 active:bg-red-700 bg-red-700 p-2 rounded">
						Sign-out
					</Link>
				</button>
			</ul>
		</div>
	);
};
