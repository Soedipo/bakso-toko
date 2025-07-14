import React, { useState, useMemo, useEffect } from "react";
import { ItemList } from "../../components/ItemList";
import { FilterButtons } from "../../components/FilterButtons";
import { SearchBar } from "../../components/SearchBar";
import { Cart } from "../../components/Cart";
import { AccountBubble } from "../../components/AccountBubble";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import useStore from "../../hooks/store/useStore";
import { LoadingSpinner } from "../../components/LoadingSpinner";
import useGetCategories from "../../hooks/store/useGetCategories";
import useGetProducts from "../../hooks/store/useGetProducts";
import { filterProducts } from "../../libs/utils";

// const products = [
// 	{
// 		id: 1,
// 		name: "Cheeseburger",
// 		category: "Food",
// 		price: 5,
// 		image: "https://via.placeholder.com/64?text=Cheeseburger",
// 	},
// 	{
// 		id: 2,
// 		name: "Fries",
// 		category: "Food",
// 		price: 3,
// 		image: "https://via.placeholder.com/64?text=Fries",
// 	},
// 	{
// 		id: 3,
// 		name: "Cola",
// 		category: "Drink",
// 		price: 2,
// 		image: "https://via.placeholder.com/64?text=Cola",
// 	},
// 	{
// 		id: 4,
// 		name: "Orange Juice",
// 		category: "Drink",
// 		price: 3,
// 		image: "https://via.placeholder.com/64?text=OJ",
// 	},
// 	{
// 		id: 5,
// 		name: "Salad",
// 		category: "Food",
// 		price: 4,
// 		image: "https://via.placeholder.com/64?text=Salad",
// 	},
// 	{
// 		id: 6,
// 		name: "Coffee",
// 		category: "Drink",
// 		price: 2,
// 		image: "https://via.placeholder.com/64?text=Coffee",
// 	},
// ];

const Cashier = () => {
	const { user, setCredentials } = useStore();
	const { categories, loadingFilter, reloadCategory } = useGetCategories();
	const { products, loadingProduct, reloadProduct } = useGetProducts();

	const [loadingItem, setLoadingItem] = useState(false);
	const [filteredItems, setFilteredItems] = useState([]);

	const [cartItems, setCartItems] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");
	const [showCheckout, setShowCheckout] = useState(false);

	// const filteredItems = useMemo(() => {
	// 	setTimeout(() => {
	// 		if (!loadingItem) {
	// 			clearInterval();
	// 			return products
	// 				.filter((item) => (selectedCategory === "All" ? true : item.category_name === selectedCategory))
	// 				.filter((item) => item?.name?.toLowerCase().includes(searchTerm.toLowerCase()))
	// 				.sort((a, b) => a.name.localeCompare(b.name));
	// 		}
	// 	}, 1500);
	// }, [selectedCategory, searchTerm]);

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

	useEffect(() => {
		if (loadingProduct) return;

		setFilteredItems(filterProducts(products, selectedCategory, searchTerm));
	}, [products, selectedCategory, searchTerm, loadingProduct]);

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
							categories={categories.map((cat) => cat.name)}
							selected={selectedCategory}
							onSelect={setSelectedCategory}
							isLoading={loadingFilter}
						/>
						<SearchBar value={searchTerm} onChange={setSearchTerm} />
						{loadingItem ? (
							<div className="flex justify-center items-center align-middle">
								<LoadingSpinner loading={loadingItem} className="text-gray-700 text-xl" />
								<span className="ml-2">Fetching item...</span>
							</div>
						) : filteredItems.length > 0 ? (
							<div className="overflow-y-scroll">
								<ItemList items={filteredItems} onAdd={addToCart} className="" />
							</div>
						) : (
							<div className="overflow-y-scroll">No products found.</div>
						)}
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
