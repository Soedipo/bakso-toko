import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCancel, faCheck, faCircleInfo } from "@fortawesome/free-solid-svg-icons";

export default function OrderCard({
	name = "",
	orderId = "",
	type = "",
	status = "",
	time = "",
	date = "",
	items = [],
}) {
	const [showDetails, setShowDetails] = useState(false);

	const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
	const displayItems = items.slice(0, 3);
	const extraItemCount = items.length - displayItems.length;

	return (
		<div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-sm space-y-3 text-sm font-medium text-gray-800">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<div>
						<div>
							Order {orderId} / {type}
						</div>
					</div>
				</div>
				<div className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">{status}</div>
			</div>

			{/* Date & Time */}
			<div className="flex justify-between text-xs text-gray-500 font-normal">
				<span>{date}</span>
				<span>{time}</span>
			</div>

			{/* Items */}
			<div className="divide-y divide-gray-200 min-h-[96px]">
				{[...displayItems, ...Array(Math.max(0, 3 - displayItems.length)).fill(null)].map((item, idx) =>
					item ? (
						<div key={idx} className="flex justify-between py-1">
							<span className="truncate w-2/5">{item.name}</span>
							<span className="w-1/5 text-center">x{item.qty}</span>
							<span className="w-1/3 text-right">${(item.qty * item.price).toFixed(2)}</span>
						</div>
					) : (
						<div key={`placeholder-${idx}`} className="flex justify-between py-1 text-transparent">
							<span className="w-2/5">-</span>
							<span className="w-1/5 text-center">-</span>
							<span className="w-1/3 text-right">-</span>
						</div>
					)
				)}
				{extraItemCount <= 0 && <div className="pt-1 text-xs text-gray-400 text-transparent">-</div>}
				{extraItemCount > 0 && <div className="pt-1 text-xs text-gray-400">+{extraItemCount} more</div>}
			</div>

			{/* Expanded Details Section */}
			{showDetails && (
				<div className="rounded-md bg-gray-50 p-3 mt-2 text-sm space-y-2 animate-fade-in">
					<div className="text-gray-600 font-semibold">Order by: {name}</div>
					<div className="text-gray-600">
						Order ID: <span className="font-mono">{orderId}</span>
					</div>
					<div className="text-gray-600">Payment Type: {type}</div>
					<div className="text-gray-600">Status: {status}</div>
					<div className="text-gray-600">
						Placed at: {date} {time}
					</div>
					{/* You can add more if needed */}
				</div>
			)}

			{/* Total */}
			<div className="flex justify-between text-base font-semibold pt-2">
				<span>Total</span>
				<span>${total.toFixed(2)}</span>
			</div>

			{/* Buttons */}
			<div className="grid grid-cols-2 gap-3 pt-2 text-sm">
				<button
					className="bg-gray-100 text-gray-700 rounded-lg py-2 font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 active:bg-gray-300 transition"
					onClick={() => setShowDetails((prev) => !prev)}
				>
					<FontAwesomeIcon icon={faCircleInfo} />
					{showDetails ? "Hide Details" : "See Details"}
				</button>
				<div className="flex gap-1 justify-evenly">
					<button className="w-1/2 bg-red-500 text-white rounded-lg py-2 font-semibold flex items-center justify-center gap-2 hover:bg-red-600 active:bg-red-700 transition">
						<FontAwesomeIcon icon={faCancel} className="text-lg font-bold" />
					</button>
					<button className="w-1/2 bg-green-500 text-white rounded-lg py-2 font-semibold flex items-center justify-center gap-2 hover:bg-green-600 active:bg-green-700 transition">
						<FontAwesomeIcon icon={faCheck} className="text-lg font-bold" />
					</button>
				</div>
			</div>
		</div>
	);
}
