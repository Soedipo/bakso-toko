import React from "react";
import { CartItemCard } from "./CartItemCard";
import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";

export const Cart = ({ cartItems, onAddQty, onRemoveQty, onSetQty, onCheckout }) => {
	const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

	return (
		<div className="flex flex-col w-1/2 bg-gray-200 p-4 rounded shadow">
			<div className="h-[5%]">
				<h2 className="text-xl font-semibold mb-2">Cart</h2>
			</div>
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
			<div className="flex flex-col justify-end h-[15%]">
				<div className="mt-4 font-semibold text-end">Total: Rp{total}</div>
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
