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
import useStore from "./hooks/store";

const RootAdmin = () => {
	const { user } = useStore((state) => state);
	console.log(user);

	return !user ? (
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
			path: "/cashier",
			element: <Cashier />,
		},
		{
			element: <RootAdmin />,
			children: [
				// {
				// 	path: "/",
				// 	element: <Dashboard />,
				// },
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
		</>
	);
}

export default App;
