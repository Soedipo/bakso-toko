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
import SideMain from "./components/AdminLayout";
import { SideNav } from "./components/SideNav";
import AdminLayout from "./components/AdminLayout";

const AdminRoot = () => {
	const { user } = useStore((state) => state);

	setAuthToken(user?.token || "");

	return !user && user.role.include(["admin"]) ? (
		<Navigate to="/login" replace={true} />
	) : (
		<>
			<AdminLayout>
				<Outlet />
			</AdminLayout>
		</>
	);
};

const CashierRoot = () => {
	const { user } = useStore((state) => state);

	setAuthToken(user?.token || "");

	return !user && user.role.include(["cashier"]) ? (
		<Navigate to="/login" replace={true} />
	) : (
		<>
			<Outlet />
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
			element: <AdminRoot />,
			children: [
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
				{
					path: "/cashier",
					element: <Cashier />,
				},
			],
		},
		{
			element: <CashierRoot />,
			children: [
				{
					path: "/",
					element: <Navigate to="/cashier" />,
				},
				{
					path: "/cashier",
					element: <Cashier />,
				},
			],
		},
	]);

	return (
		<>
			<RouterProvider router={router} />

			<Toaster richColors position="bottom-right" expand={true} />
		</>
	);
}

export default App;
