import React, { useState } from "react";
import OrderCard from "../../components/OrderCard";
import { SearchBar } from "../../components/SearchBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const dummyOrders = [
	{
		name: "Morgan Cox",
		orderId: "#910",
		type: "Takeaway",
		status: "In Progress",
		time: "06:19 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Vegetarian Pad Thai", qty: 1, price: 16.99 },
			{ name: "Shrimp Tacos", qty: 2, price: 19.49 },
			{ name: "Belgian Waffles", qty: 1, price: 38.98 },
			{ name: "Freshly Coffee", qty: 1, price: 11.5 },
			{ name: "Spring Rolls", qty: 1, price: 9.99 },
		],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
		],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
		],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
		],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 }],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
		],
	},
	{
		name: "Alex Lee",
		orderId: "#911",
		type: "Dine-In",
		status: "Pending",
		time: "05:45 PM",
		date: "Wed, July 12, 2023",
		items: [
			{ name: "Spaghetti Carbonara", qty: 1, price: 12.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
			{ name: "Garlic Bread", qty: 1, price: 4.5 },
		],
	},
	// Add more mock orders as needed
];

function OrderList() {
	const [searchTerm, setSearchTerm] = useState("");

	return (
		<>
			<main className="flex flex-col flex-1 bg-gray-100 overflow-hidden relative">
				<div className="w-full overflow-y-auto p-2 sm:p-4 lg:p-6">
					<div className="flex justify-end mb-2 gap-2">
						<div className="flex items-center">
							<SearchBar value={searchTerm} onChange={setSearchTerm} className="" placeholder="Search Order Number" />
						</div>
					</div>
					<div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
						{dummyOrders.map((order, idx) => (
							<OrderCard key={idx} {...order} />
						))}
					</div>
				</div>
			</main>
		</>
	);
}

export default OrderList;
