import React from "react";
import { CartItemCard } from "./CartItemCard";
import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import PaymentWrapper from "./PaymentWrapper";
import { formatCurrency } from "../libs/utils";
import PaymentCard from "./PaymentCard";

export const Cart = ({
	cartItems,
	onAddQty,
	onRemoveQty,
	onSetQty,
	onCheckout,
	methods,
	selectedMethod,
	setSelectedMethod,
}) => {
	const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

	return (
		<div className="flex flex-col 3xl:w-1/2 w-4/12 bg-gray-200 p-4 rounded shadow">
			{/* Title */}
			<div className="h-[5%]">
				<h2 className="text-xl font-semibold mb-2">Cart</h2>
			</div>

			{/* Cart Items */}
			{cartItems.length === 0 ? (
				<div className="flex h-[80%] justify-center items-center text-center">
					<div className="text-gray-500 text-lg">No items in cart.</div>
				</div>
			) : (
				<div className="space-y-2 h-[80%] overflow-y-auto">
					{cartItems.map((item) => (
						<CartItemCard key={item.id} item={item} onAddQty={onAddQty} onRemoveQty={onRemoveQty} onSetQty={onSetQty} />
					))}
				</div>
			)}

			{/* Total */}
			<div className="flex h-[15%] justify-between items-center">
				<div className="mt-4 2xl:text-xl text-lg font-semibold">Total: </div>
				<div className="mt-4 2xl:text-xl text-lg font-semibold">{formatCurrency(total, "IDR")}</div>
			</div>

			{/* Payment Method */}
			<div className="grid grid-cols-2 gap-4">
				{methods.map((method) => (
					<PaymentCard
						key={method.id}
						method={method}
						selectedMethod={selectedMethod}
						setSelectedMethod={setSelectedMethod}
					/>
				))}
			</div>

			{/* Checkout Button */}
			<div className="flex flex-col justify-end h-[15%]">
				<Button
					variant="primary"
					size="md"
					className="w-full mt-3 cursor-pointer"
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
