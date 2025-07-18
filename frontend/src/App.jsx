import {
	BrowserRouter as Router,
	Routes,
	Route,
	createBrowserRouter,
	RouterProvider,
	Navigate,
	Outlet,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/auth/register";
import Login from "./pages/auth/login";
import Product from "./pages/product";
import Account from "./pages/account/account";
import Cashier from "./pages/cashier";
import useStore from "./hooks/store/useStore";
import { setAuthToken } from "./libs/apiCall";
import { Toaster } from "sonner";
import SideMain from "./components/SideMain";
import { SideNav } from "./components/SideNav";

const RootAdmin = () => {
	const { user } = useStore((state) => state);

	setAuthToken(user?.token || "");

	return !user ? (
		<Navigate to="/login" replace={true} />
	) : (
		<>
			<SideNav />
			<SideMain>
				<Outlet />
			</SideMain>
		</>
	);
};

function App() {
	const router = createBrowserRouter([
		{
			path: "/login",
			element: <Login />,
		},
		{
			element: <RootAdmin />,
			children: [
				{
					path: "/cashier",
					element: <Cashier />,
				},
				{
					path: "/",
					element: <Navigate to="/dashboard" />,
				},
				{
					path: "/dashboard",
					element: <Dashboard />,
				},
				{
					path: "/account",
					element: <Account />,
				},
				{
					path: "/product",
					element: <Product />,
				},
				{
					path: "/register",
					element: <Register />,
				},
			],
		},
	]);

	return (
		<>
			<RouterProvider router={router} />

			<Toaster richColors position="bottom-right" />
		</>
	);
}

export default App;
