import React, { useState, useEffect } from "react";
import { ItemList } from "../../components/ItemList";
import { FilterButtons } from "../../components/FilterButtons";
import { SearchBar } from "../../components/SearchBar";
import { Cart } from "../../components/Cart";
import { AccountBubble } from "../../components/AccountBubble";
import { LoadingSpinner } from "../../components/LoadingSpinner";

import { filterProducts } from "../../libs/utils";
import { ConfirmModal } from "../../components/ConfirmModal";
import { Button } from "../../components/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import useGetCategories from "../../hooks/product/useGetCategories";
import useGetProducts from "../../hooks/product/useGetProducts";
import { useCreatePayment } from "../../hooks/payment/useCreatePayment";

const Cashier = () => {
	const { categories, loadingFilter } = useGetCategories();
	const { products, loadingProduct } = useGetProducts();
	const { createPayment, loading: loadingPayment } = useCreatePayment({ onSuccess: () => setCartItems([]) });

	const [filteredItems, setFilteredItems] = useState([]);
	const [cartItems, setCartItems] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");
	const [showCheckout, setShowCheckout] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [selectedMethod, setSelectedMethod] = useState();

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

	const checkoutCart = () => {
		const payload = {
			paymentMethodId: selectedMethod,
			totalAmount: total,
			cartItems: cartItems.map((ci) => ({
				id: ci.id,
				quantity: ci.quantity,
				unit_price: ci.price,
				total_price: ci.price * ci.quantity,
			})),
		};

		createPayment(payload);
	};

	useEffect(() => {
		if (loadingProduct) return;
		setFilteredItems(filterProducts(products, selectedCategory, searchTerm));
	}, [products, selectedCategory, searchTerm, loadingProduct]);

	return (
		<>
			<ConfirmModal
				title="Confirm Checkout"
				description={`Total: Rp${total}`}
				visible={showCheckout}
				confirmCallback={() => {
					checkoutCart();
					setShowCheckout(false);
				}}
				cancelCallback={() => setShowCheckout(false)}
			/>

			<div className="flex flex-col w-screen h-screen bg-gray-100">
				<header className="flex justify-between items-center px-4 py-2 bg-gray-800 text-white shadow">
					<div
						className={`flex items-center gap-2 relative rounded-e-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
							menuOpen ? "translate-x-0" : "-translate-x-[85%]"
						}`}
					>
						<Button variant="danger" size="md" className="rounded-xl shadow">
							Cashier
						</Button>

						<Button variant="success" size="md" className="rounded-xl shadow">
							Order List
						</Button>

						<Button
							variant="custom"
							base="justLayout"
							size="xxl"
							onClick={() => setMenuOpen(!menuOpen)}
							className={`w-16 h-10 z-10 -ml-2 rounded-e-2xl transition-transform duration-500 ease-out-back`}
						>
							{/* ${menuOpen ? "translate-x-0" : ""} */}
							<FontAwesomeIcon
								icon={faArrowRight}
								className={`transition-transform duration-500 ease-out ${menuOpen ? "rotate-180" : ""}`}
							/>
						</Button>
					</div>

					<h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold">Kasir</h1>
					<AccountBubble absoluteRight={false} />
				</header>

				<main className="flex flex-1 lg:flex-row gap-4 p-4 overflow-hidden">
					<section className="flex flex-col w-full lg:w-11/12 bg-white rounded shadow p-4 overflow-y-auto">
						<h2 className="text-lg font-semibold mb-2">Items</h2>
						<FilterButtons
							categories={categories.map((cat) => cat.name)}
							selected={selectedCategory}
							onSelect={setSelectedCategory}
							isLoading={loadingFilter}
						/>
						<SearchBar value={searchTerm} onChange={setSearchTerm} />
						<div className="flex-1 overflow-y-auto mt-2">
							{loadingProduct ? (
								<div className="flex items-center justify-center gap-2">
									<LoadingSpinner loading={true} />
									<span>Loading products...</span>
								</div>
							) : filteredItems.length > 0 ? (
								<ItemList
									items={filteredItems}
									onAdd={addToCart}
									className="grid gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
								/>
							) : (
								<p>No products found.</p>
							)}
						</div>
					</section>

					<Cart
						cartItems={cartItems}
						onAddQty={addQty}
						onRemoveQty={removeQty}
						onSetQty={setQty}
						onCheckout={() => setShowCheckout(true)}
						methods={[
							{ id: 1, name: "Cash" },
							{ id: 2, name: "QRIS" },
						]}
						selectedMethod={selectedMethod}
						setSelectedMethod={setSelectedMethod}
					/>
				</main>

				<footer className="p-2 text-center text-gray-600 text-xs bg-gray-200 shadow-inner">
					© {new Date().getFullYear()} Kasir System. All rights reserved.
				</footer>
			</div>
		</>
	);
};

export default Cashier;
