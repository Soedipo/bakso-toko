import React, { useState, useEffect } from "react";
import { ItemList } from "../../components/ItemList";
import { FilterButtons } from "../../components/FilterButtons";
import { SearchBar } from "../../components/SearchBar";
import { Cart } from "../../components/Cart";
import { AccountBubble } from "../../components/AccountBubble";
import { LoadingSpinner } from "../../components/LoadingSpinner";

import { filterProducts, formatCurrency } from "../../libs/utils";
import { ConfirmModal } from "../../components/ConfirmModal";
import { Button } from "../../components/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import useGetCategories from "../../hooks/product/useGetCategories";
import useGetProducts from "../../hooks/product/useGetProducts";
import { useCreateOrder } from "../../hooks/order/useCreateOrder";
import { useNavigate } from "react-router-dom";

const Cashier = () => {
	const navigate = useNavigate();
	const { categories, loadingFilter } = useGetCategories();
	const { products, loadingProduct } = useGetProducts();
	const { createOrder, loading: loadingOrder } = useCreateOrder({ onSuccess: () => setCartItems([]) });

	const [filteredItems, setFilteredItems] = useState([]);
	const [cartItems, setCartItems] = useState([]);
	const [selectedCategory, setSelectedCategory] = useState("All");
	const [searchTerm, setSearchTerm] = useState("");
	const [showCheckout, setShowCheckout] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const [selectedMethod, setSelectedMethod] = useState();
	const [selectedOrderType, setSelectedOrderType] = useState();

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
			orderTypeId: selectedOrderType,
			paymentMethodId: selectedMethod,
			totalAmount: total,
			cartItems: cartItems.map((ci) => ({
				id: ci.id,
				quantity: ci.quantity,
				unit_price: ci.price,
				total_price: ci.price * ci.quantity,
				note: ci.note || "", // ✅ include note
			})),
		};

		createOrder(payload);
	};

	useEffect(() => {
		if (loadingProduct) return;
		setFilteredItems(filterProducts(products, selectedCategory, searchTerm));
	}, [products, selectedCategory, searchTerm, loadingProduct]);

	return (
		<>
			<ConfirmModal
				title="Confirm Checkout"
				description={`Total: ${formatCurrency(total, "IDR")}`}
				visible={showCheckout}
				confirmCallback={() => {
					checkoutCart();
					setShowCheckout(false);
				}}
				cancelCallback={() => setShowCheckout(false)}
			/>

			<main className="flex flex-1 flex-col md:flex-row gap-4 p-4 overflow-hidden">
				<section className="flex flex-col w-full md:w-7/12 lg:w-11/12 bg-white rounded shadow p-4 overflow-y-auto">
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
					onSetNote={(id, note) => setCartItems((prev) => prev.map((ci) => (ci.id === id ? { ...ci, note } : ci)))}
					onCheckout={() => setShowCheckout(true)}
					methods={[
						{ id: 1, name: "Cash" },
						{ id: 2, name: "QRIS" },
					]}
					selectedOrderType={selectedOrderType}
					setSelectedOrderType={setSelectedOrderType}
					selectedMethod={selectedMethod}
					setSelectedMethod={setSelectedMethod}
					className="md:w-5/12 lg:w-1/3"
				/>
			</main>
		</>
	);
};

export default Cashier;
