import React, { useEffect, useState } from "react";
import OrderCard from "../../components/OrderCard";
import { SearchBar } from "../../components/SearchBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../components/Button";
import { useGetOrders } from "../../hooks/order/useGetOrders";
import { formatCurrency, formatDate } from "../../libs/utils";

const dummyOrders = [
	{
		name: "Morgan Cox",
		orderId: "#910",
		type: "Takeaway",
		status: 1,
		date: formatDate("2025-08-07T07:50:22.374Z"),
		items: [
			{ name: "Vegetarian Pad Thai", qty: 1, price: 16.99 },
			{ name: "Shrimp Tacos", qty: 2, price: 19.49 },
			{ name: "Belgian Waffles", qty: 1, price: 38.98 },
			{ name: "Freshly Coffee", qty: 1, price: 11.5 },
			{ name: "Spring Rolls", qty: 1, price: 9.99 },
		],
	},
	// Add more mock orders as needed
];

function OrderList() {
	const [searchTerm, setSearchTerm] = useState("");
	const [statusFilter, setStatusFilter] = useState(0);
	const [showFilter, setShowFilter] = useState(false);
	const [filters, setFilters] = useState({
		page: 1,
		limit: 10,
		order: "desc",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
	});

	const resetFilters = {
		page: 1,
		limit: 10,
		order: "desc",
		startDate: new Date().toISOString().slice(0, 10),
		endDate: new Date().toISOString().slice(0, 10),
	};

	const {
		orders,
		meta,
		loading,
		error,
		goToNextPage,
		goToPrevPage,
		setFilters: setOrderFilter,
	} = useGetOrders(filters);

	const [orderList, setOrderList] = useState(null);

	const onStatusChange = (orderId, newStatus) => {
		setOrderList((prevOrders) =>
			prevOrders.map((order) => (order.orderId === orderId ? { ...order, status: newStatus } : order))
		);
	};

	useEffect(() => {
		if (!Array.isArray(orders)) {
			setOrderList([]);
			return;
		}

		const mappedOrders = orders.map((p) => ({
			orderId: p.uuid,
			orderNumber: p.order_number,
			type: p.order_type,
			status: p.order_status_id,
			total_amount: formatCurrency(p.total_amount, "IDR"),
			date: formatDate(p.createdat),
			items: p.items.map((i) => ({
				name: i.name,
				qty: i.quantity,
				price: formatCurrency(i.total_price, "IDR"),
				note: i.note
			})),
		}));

		setOrderList(mappedOrders);
	}, [orders]);

	return (
		<>
			<main className="flex flex-col flex-1 bg-gray-100 overflow-hidden relative">
				<div className="w-full overflow-y-auto p-2 sm:p-4 lg:p-6">
					<div className="flex justify-between mb-2 gap-2">
						<div className="flex gap-2">
							<Button variant="primary" size="md" onClick={() => setStatusFilter(0)}>
								All
							</Button>
							<Button variant="warning" size="md" onClick={() => setStatusFilter(1)}>
								In-Progress
							</Button>
							<Button variant="success" size="md" onClick={() => setStatusFilter(2)}>
								Completed
							</Button>
							<Button variant="danger" size="md" onClick={() => setStatusFilter(3)}>
								Cancelled
							</Button>
						</div>
						<div className="flex items-center">
							<SearchBar value={searchTerm} onChange={setSearchTerm} className="" placeholder="Search Order Number" />
						</div>
					</div>
					<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
						{orderList !== null &&
							orderList
								.filter((o) => o.status === statusFilter || statusFilter === 0)
								.map((order, idx) => <OrderCard key={idx} {...order} onStatusChange={onStatusChange} />)}
					</div>
				</div>
			</main>
		</>
	);
}

export default OrderList;
