import { Button } from "./Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { formatCurrency } from "../libs/utils";
import { useStore } from "zustand";

export const CartItemCard = ({ item, onAddQty, onRemoveQty, onSetQty, onSetNote }) => {
	const { user } = useStore((state) => state);
	
	const handleQtyChange = (e) => {
		const qty = parseInt(e.target.value);
		if (!isNaN(qty) && qty >= 1) {
			onSetQty(item.id, qty);
		}
	};

	const totalPrice = formatCurrency(item.price * item.quantity, "IDR");

	return (
		<div className="flex flex-col items-center bg-gray-50 border rounded p-3 shadow-sm">
			<div className="w-full flex bg-gray-50 p-3">
				{item.image ? (
					<img
						src={import.meta.env.VITE_IMAGE_URL + item.image + "?t=" + user?.token}
						alt={item.name}
						className="w-16 h-16 mr-3 object-cover rounded-lg border"
					/>
				) : (
					<div className="flex items-center justify-center w-16 h-16 mr-3 object-cover rounded-lg border text-xs bg-zinc-300 text-gray-400 border-zinc-200">
						No Image
					</div>
				)}

				{/* ✅ name + price */}
				<div className="flex-1 min-w-0 flex flex-col">
					<p className="font-medium text-xs sm:text-base md:text-lg truncate">{item.name}</p>
					<p className="text-xs md:text-sm text-gray-600">{formatCurrency(item.price, "IDR")}</p>
				</div>
				<div className="flex flex-col items-end justify-between">
					<div className="flex items-center gap-1">
						{/* Minus button */}
						<Button
							variant="danger"
							size="custom"
							onClick={() => onRemoveQty(item.id)}
							className="2xl:w-7 2xl:h-7 w-5 h-5 rounded-full flex items-center justify-center text-base shadow-sm"
						>
							<FontAwesomeIcon icon={faMinus} />
						</Button>

						{/* Quantity input */}
						<input
							type="text"
							value={item.quantity}
							onChange={(e) => handleQtyChange(e)}
							className="w-6 h-7 border rounded text-center text-base focus:outline-none bg-transparent outline-none border-none focus:bg-zinc-300 transition-all duration-300"
						/>

						{/* Plus button */}
						<Button
							variant="success"
							size="custom"
							onClick={() => onAddQty(item.id)}
							className="2xl:w-7 2xl:h-7 w-5 h-5 rounded-full flex items-center justify-center text-base shadow-sm"
						>
							<FontAwesomeIcon icon={faPlus} />
						</Button>
					</div>

					<div className="">
						<div className="text-md font-bold text-gray-900">{totalPrice}</div>
					</div>
				</div>
			</div>
			<div className="w-full flex items-center">
				<div className="relative w-full">
					<FontAwesomeIcon icon={faPenToSquare} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
					<input
						type="text"
						className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-400 bg-gray-50 focus:bg-white transition"
						placeholder="Add notes..."
						value={item.note || ""} // <-- controlled
						onChange={(e) => onSetNote(item.id, e.target.value)} // <-- update cartItems
					/>
				</div>
			</div>
		</div>
	);
};
