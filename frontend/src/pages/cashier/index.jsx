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
import { faArrowRight, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import useGetCategories from "../../hooks/product/useGetCategories";
import useGetProducts from "../../hooks/product/useGetProducts";
import { useCreateOrder } from "../../hooks/order/useCreateOrder";
import { useNavigate } from "react-router-dom";
import { ItemCard } from "../../components/ItemCard";
import { useMediaQuery } from "../../hooks/libs/useMediaQuery";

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
	const [dragStartY, setDragStartY] = useState(null);
	const [dragOffset, setDragOffset] = useState(0);

	const handlePointerDown = (e) => {
		setDragStartY(e.clientY || e.touches?.[0]?.clientY);
	};

	const handlePointerUp = () => {
		if (dragOffset > 100) {
			// threshold: if dragged down more than 100px, close
			setMenuOpen(false);
		}
		setDragStartY(null);
		setDragOffset(0);
	};

	const handlePointerMove = (e) => {
		if (dragStartY === null) return;

		const currentY = e.clientY || e.touches?.[0]?.clientY;
		const offset = Math.max(0, currentY - dragStartY); // only drag downward
		setDragOffset(offset);
	};

	const isMd = useMediaQuery("(min-width: 768px)");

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

			<main className="flex flex-1 flex-col md:flex-row gap-4 p-2 md:p-4 overflow-hidden relative">
				{/* Product List */}
				<section className="flex flex-col w-full md:w-7/12 lg:w-11/12 bg-white rounded shadow p-2 md:p-4 overflow-y-auto">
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
							<ItemList items={filteredItems} onAdd={addToCart} className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3" />
						) : (
							<p>No products found.</p>
						)}
					</div>
				</section>

				{menuOpen && <div className="fixed inset-0 bg-black/40 z-20" onClick={() => setMenuOpen(false)} />}

				{isMd ? (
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
						className="md:w-5/12 lg:w-1/3 md:block"
					/>
				) : (
					<>
						{/* Mobile Cart Drawer */}
						{/* Floating Cart Button for mobile */}
						<button
							onClick={() => setMenuOpen(true)}
							className="md:hidden fixed bottom-6 right-6 bg-blue-600 text-white rounded-full shadow-lg w-14 h-14 flex items-center justify-center z-20"
						>
							<FontAwesomeIcon icon={faShoppingCart} size="lg" />
							{cartItems.length > 0 && (
								<span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-2 py-0.5">
									{cartItems.length}
								</span>
							)}
						</button>

						<div
							className={`fixed inset-x-0 bottom-0 bg-gray-100 rounded-t-2xl shadow-lg transform transition-transform duration-300 z-30 md:hidden ${
								menuOpen ? "translate-y-0" : "translate-y-full"
							}`}
							style={{
								touchAction: "none", // prevents browser scrolling interfering with drag
								transform: `translateY(${menuOpen ? dragOffset : 100}%)`,
								transition: dragStartY === null ? "transform 0.5s ease" : "none",
							}}
							// onMouseDown={handlePointerDown}
							// onMouseMove={handlePointerMove}
							// onMouseUp={handlePointerUp}
							// onTouchStart={handlePointerDown}
							// onTouchMove={handlePointerMove}
							// onTouchEnd={handlePointerUp}
							onPointerDown={handlePointerDown}
							onPointerMove={handlePointerMove}
							onPointerUp={handlePointerUp}
						>
							{/* Handle / Capsule */}
							<div className="flex justify-center py-3">
								<button
									onClick={() => setMenuOpen(false)}
									className="w-12 h-1.5 bg-gray-400 rounded-full transition-transform active:scale-90"
								/>
							</div>

							{/* Cart content */}
							<Cart
								cartItems={cartItems}
								onAddQty={addQty}
								onRemoveQty={removeQty}
								onSetQty={setQty}
								onSetNote={(id, note) =>
									setCartItems((prev) => prev.map((ci) => (ci.id === id ? { ...ci, note } : ci)))
								}
								onCheckout={() => {
									setShowCheckout(true);
									setMenuOpen(false);
								}}
								methods={[
									{ id: 1, name: "Cash" },
									{ id: 2, name: "QRIS" },
								]}
								selectedOrderType={selectedOrderType}
								setSelectedOrderType={setSelectedOrderType}
								selectedMethod={selectedMethod}
								setSelectedMethod={setSelectedMethod}
							/>
						</div>
					</>
				)}
			</main>
		</>
	);
};

export default Cashier;
