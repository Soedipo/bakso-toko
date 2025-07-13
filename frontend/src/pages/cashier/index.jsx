import React, { useState, useMemo } from "react";
import { ItemList } from "../../components/ItemList";
import { FilterButtons } from "../../components/FilterButtons";
import { SearchBar } from "../../components/SearchBar";
import { Cart } from "../../components/Cart";
import { SideNav } from "../../components/SideNav";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { AccountBubble } from "../../components/AccountBubble";

const dummyItems = [
	{
		id: 1,
		name: "Cheeseburger",
		category: "Food",
		price: 5,
		image: "https://via.placeholder.com/64?text=Cheeseburger",
	},
	{
		id: 2,
		name: "Fries",
		category: "Food",
		price: 3,
		image: "https://via.placeholder.com/64?text=Fries",
	},
	{
		id: 3,
		name: "Cola",
		category: "Drink",
		price: 2,
		image: "https://via.placeholder.com/64?text=Cola",
	},
	{
		id: 4,
		name: "Orange Juice",
		category: "Drink",
		price: 3,
		image: "https://via.placeholder.com/64?text=OJ",
	},
	{
		id: 5,
		name: "Salad",
		category: "Food",
		price: 4,
		image: "https://via.placeholder.com/64?text=Salad",
	},
	{
		id: 6,
		name: "Coffee",
		category: "Drink",
		price: 2,
		image: "https://via.placeholder.com/64?text=Coffee",
	},
];

const categories = [
	"All",
	"Food",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
	"Drink",
];

const Cashier = () => {
	const [cartItems, setCartItems] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");
	const [showCheckout, setShowCheckout] = useState(false);

	const filteredItems = useMemo(() => {
		return dummyItems
			.filter((item) => (selectedCategory === "All" ? true : item.category === selectedCategory))
			.filter((item) => item.name.toLowerCase().includes(searchTerm.toLowerCase()))
			.sort((a, b) => a.name.localeCompare(b.name));
	}, [selectedCategory, searchTerm]);

	const addToCart = (item) => {
		setCartItems((prev) => {
			const existing = prev.find((ci) => ci.id === item.id);
			if (existing) {
				return prev.map((ci) => (ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
			}
			return [...prev, { ...item, quantity: 1 }];
		});
	};

	const addQty = (id) => {
		setCartItems((prev) => prev.map((ci) => (ci.id === id ? { ...ci, quantity: ci.quantity + 1 } : ci)));
	};

	const removeQty = (id) => {
		setCartItems((prev) =>
			prev.map((ci) => (ci.id === id ? { ...ci, quantity: ci.quantity - 1 } : ci)).filter((ci) => ci.quantity > 0)
		);
	};

	const setQty = (id, quantity) => {
		setCartItems((prev) => prev.map((ci) => (ci.id === id ? { ...ci, quantity } : ci)));
	};

	const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

	return (
		<>
			<AccountBubble />
			<div className="flex flex-col w-screen h-screen p-4 bg-gray-600">
				<div className="h-[5%]">
					<h1 className="text-xl font-bold mb-4 justify-center text-center">Kasir</h1>
				</div>
				<div className="flex w-full h-[90%] justify-center gap-2">
					<div className="flex flex-col w-1/2 bg-gray-200 p-4 rounded shadow">
						<h2 className="text-xl font-semibold">Items</h2>
						<FilterButtons
							categories={categories}
							selected={selectedCategory}
							onSelect={setSelectedCategory}
							// className="h-1/4"
						/>
						<SearchBar value={searchTerm} onChange={setSearchTerm} />
						<div className="overflow-y-scroll">
							<ItemList items={filteredItems} onAdd={addToCart} className="" />
						</div>
					</div>
					<Cart
						cartItems={cartItems}
						onAddQty={addQty}
						onRemoveQty={removeQty}
						onSetQty={setQty}
						onCheckout={() => setShowCheckout(true)}
					/>
				</div>
				<div className="text-sm">
					<h1 className="font-bold justify-center mt-4 text-center">Kasir</h1>
				</div>

				{showCheckout && (
					<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
						<div className="bg-white p-6 rounded shadow-lg w-80 text-center">
							<h3 className="text-xl font-semibold mb-4">Confirm Checkout</h3>
							<p className="mb-4">Total: Rp{total}</p>
							<button
								className="bg-green-600 text-white px-4 py-2 rounded mr-2"
								onClick={() => {
									setCartItems([]);
									setShowCheckout(false);
								}}
							>
								Confirm
							</button>
							<button className="bg-gray-400 text-white px-4 py-2 rounded" onClick={() => setShowCheckout(false)}>
								Cancel
							</button>
						</div>
					</div>
				)}
			</div>
		</>
	);
};

export default Cashier;
