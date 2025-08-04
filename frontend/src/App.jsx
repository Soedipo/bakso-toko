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
import Category from "./pages/category";
import Account from "./pages/account/account";
import Cashier from "./pages/cashier";
import useStore from "./hooks/store/useStore";
import { Toaster } from "sonner";
import SideMain from "./components/AdminLayout";
import { SideNav } from "./components/SideNav";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoot from "./components/routes/ProtectedRoot";
import RoleRoute from "./components/routes/RoleRoute";
import OrderList from "./pages/cashier/orderList";
import CashierLayout from "./components/layout/CashierLayout";

const RoleRedirect = () => {
	const { user } = useStore((state) => state);

	if (!user) return <Navigate to="/login" replace />;

	switch (user.role) {
		case "admin":
			return <Navigate to="/dashboard" replace />;
		case "cashier":
			return <Navigate to="/cashier" replace />;
		default:
			return <Navigate to="/unauthorized" replace />;
	}
};

function App() {
	const router = createBrowserRouter([
		{
			path: "/login",
			element: <Login />,
		},
		{
			path: "/dashboard",
			element: (
				<AdminLayout>
					<Dashboard />
				</AdminLayout>
			),
		},
		{
			path: "/category",
			element: (
				<AdminLayout>
					<Category />
				</AdminLayout>
			),
		},
		{
			path: "/product",
			element: (
				<AdminLayout>
					<Product />
				</AdminLayout>
			),
		},
		{
			path: "cashier",
			element: (
				<CashierLayout>
					<Cashier />
				</CashierLayout>
			),
		},
		{
			path: "order-list",
			element: (
				<CashierLayout>
					<OrderList />
				</CashierLayout>
			),
		},
		{
			path: "/",
			element: <ProtectedRoot />,
			children: [
				{
					index: true,
					element: <RoleRedirect />,
				},
				// {
				// 	path: "dashboard",
				// 	element: (
				// 		<RoleRoute allowedRoles={["admin"]}>
				// 			<AdminLayout>
				// 				<Dashboard />
				// 			</AdminLayout>
				// 		</RoleRoute>
				// 	),
				// },
				// {
				// 	path: "product",
				// 	element: (
				// 		<RoleRoute allowedRoles={["admin"]}>
				// 			<AdminLayout>
				// 				<Product />
				// 			</AdminLayout>
				// 		</RoleRoute>
				// 	),
				// },
				{
					path: "category",
					element: (
						<RoleRoute allowedRoles={["admin"]}>
							<AdminLayout>
								<Category />
							</AdminLayout>
						</RoleRoute>
					),
				},
				{
					path: "account",
					element: (
						<RoleRoute allowedRoles={["admin"]}>
							<AdminLayout>
								<Account />
							</AdminLayout>
						</RoleRoute>
					),
				},
				{
					path: "register",
					element: (
						<RoleRoute allowedRoles={["admin"]}>
							<AdminLayout>
								<Register />
							</AdminLayout>
						</RoleRoute>
					),
				},
				// {
				// 	path: "cashier",
				// 	element: (
				// 		<RoleRoute allowedRoles={["admin", "cashier"]}>
				// 			<CashierLayout>
				// 				<Cashier />
				// 			</CashierLayout>
				// 		</RoleRoute>
				// 	),
				// },
				// {
				// 	path: "order-list",
				// 	element: (
				// 		<RoleRoute allowedRoles={["admin", "cashier"]}>
				// 			<CashierLayout>
				// 				<OrderList />
				// 			</CashierLayout>
				// 		</RoleRoute>
				// 	),
				// },
				// {
				// 	path: "unauthorized",
				// 	element: <Unauthorized />,
				// },
				// {
				// 	path: "*",
				// 	element: <NotFound />,
				// },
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
