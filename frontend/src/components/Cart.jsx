import React from "react";
import { CartItemCard } from "./CartItemCard";
import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import OrderWrapper from "./OrderWrapper";
import { formatCurrency } from "../libs/utils";
import PaymentMethodCard from "./PaymentMethodCard";

export const Cart = ({
	cartItems,
	onSetNote,
	onAddQty,
	onRemoveQty,
	onSetQty,
	onCheckout,
	methods,
	selectedOrderType,
	setSelectedOrderType,
	selectedMethod,
	setSelectedMethod,
}) => {
	const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

	const OrderToggle = () => {
		return (
			<div className="flex justify-center">
				<div className="bg-white rounded-full shadow p-1 flex gap-2">
					<button
						type="button"
						className={`px-4 rounded-full transition ${
							selectedOrderType === 1 ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
						}`}
						onClick={() => setSelectedOrderType(1)}
					>
						Dine-in
					</button>
					<button
						type="button"
						className={`px-4 rounded-full transition ${
							selectedOrderType === 2 ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
						}`}
						onClick={() => setSelectedOrderType(2)}
					>
						Takeaway
					</button>
				</div>
			</div>
		);
	};

	return (
		<div className="flex flex-col w-full md:w-5/12 3xl:w-1/2 p-4 h-[80vh] md:h-auto rounded shadow 2xl:text-base text-sm bg-gray-200">
			{/* Title */}
			<div className="h-[5%] flex justify-between mb-2 items-center">
				<h2 className="2xl:text-xl text-lg font-semibold">Cart</h2>
				{/* Order Type Toggle */}
				<OrderToggle />
			</div>

			{/* Cart Items */}
			{cartItems.length === 0 ? (
				<div className="flex h-[80%] justify-center items-center text-center">
					<div className="text-gray-500 text-lg">No items in cart.</div>
				</div>
			) : (
				<div className="space-y-2 h-[80%] overflow-y-auto">
					{cartItems.map((item) => (
						<CartItemCard
							key={item.id}
							item={item}
							onAddQty={onAddQty}
							onRemoveQty={onRemoveQty}
							onSetQty={onSetQty}
							onSetNote={onSetNote}
						/>
					))}
				</div>
			)}

			{/* Total */}
			<div className="flex my-4 sm:h-[15%] justify-between items-center">
				<div className="2xl:text-xl xl:text-lg text-base font-semibold">Total: </div>
				<div className="2xl:text-xl xl:text-lg text-base font-semibold">{formatCurrency(total, "IDR")}</div>
			</div>

			{/* Payment Method */}
			<div className="grid grid-cols-2 gap-4">
				{methods.map((method) => (
					<PaymentMethodCard
						key={method.id}
						method={method}
						selectedMethod={selectedMethod}
						setSelectedMethod={setSelectedMethod}
					/>
				))}
			</div>

			{/* Checkout Button */}
			<div className="flex flex-col mt-3 justify-end sm:h-[15%]">
				<Button
					variant="primary"
					size="md"
					className="w-full cursor-pointer"
					onClick={onCheckout}
					leftIcon={<FontAwesomeIcon icon={faShoppingCart} />}
					disabled={cartItems.length === 0}
				>
					Checkout
				</Button>
			</div>
		</div>
	);
};
