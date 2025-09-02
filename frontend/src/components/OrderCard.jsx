import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCancel, faCheck, faCircleInfo, faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import clsx from "clsx";
import { ConfirmModal } from "./ConfirmModal";
import { Button } from "./Button";
import { useUpdateOrderStatus } from "../hooks/order/useUpdateOrderStatus ";
import { useMediaQuery } from "../hooks/libs/useMediaQuery";

export default function OrderCard({
	name = "",
	orderId = "",
	orderNumber = "",
	type = "",
	status = "",
	total_amount = "",
	date = "",
	items = [],
	onStatusChange = () => {},
}) {
	const [showDetails, setShowDetails] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [confirmType, setConfirmType] = useState("complete");
	const { updateStatus, loading } = useUpdateOrderStatus();
	const isMd = useMediaQuery("(min-width: 768px)");

	const displayItems = items.slice(0, 3);
	const extraItemCount = items.length - displayItems.length;

	const statuses = {
		1: "pending",
		2: "completed",
		3: "cancelled",
	};
	const statusVariants = {
		1: "bg-yellow-100 text-yellow-700",
		2: "bg-green-100 text-green-700",
		3: "bg-red-100 text-red-700",
	};

	// ✅ confirm action
	const onConfirm = async () => {
		setShowConfirm(false);
		let isStatusUpdated = false;
		if (confirmType === "complete") {
			isStatusUpdated = await updateStatus(orderId, "completed");
			if (isStatusUpdated) onStatusChange(orderId, 2);
		} else if (confirmType === "cancel") {
			isStatusUpdated = await updateStatus(orderId, "cancelled");
			if (isStatusUpdated) onStatusChange(orderId, 3);
		}
	};

	const handleShowDetails = () => {
		if ((extraItemCount > 0 && isMd) || !isMd) {
			setShowDetails((prev) => !prev);
		}
	};

	return (
		<>
			{/* ✅ Full layout (tablet/desktop) */}
			<div className="hidden sm:block">
				<div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-sm space-y-3 text-sm font-medium text-gray-800">
					{/* Header */}
					<div className="flex flex-col space-y-3">
						<div className="flex items-center justify-between">
							<div className="font-bold text-xl">{orderNumber}</div>
							<div className={clsx("text-xs px-3 py-1 rounded-full font-semibold", statusVariants[status])}>
								{statuses[status]}
							</div>
						</div>
						<div className="flex items-center justify-between text-xs text-gray-500">
							<div className="font-semibold">{type}</div>
							<div className="font-semibold">{date}</div>
						</div>
					</div>

					{/* Items */}
					<div className="divide-y divide-transparent min-h-[96px]">
						{[...displayItems, ...Array(Math.max(0, 3 - displayItems.length)).fill(null)].map((item, idx) =>
							item ? (
								<div key={idx} className="py-1 border-y-2">
									<div className="flex justify-between">
										<span className="truncate w-2/5">{item.name}</span>
										<span className="w-1/5 text-center">x{item.qty}</span>
										<span className="w-1/3 text-right">{item.price}</span>
									</div>
									<div className="text-gray-400">
										<FontAwesomeIcon icon={faPenToSquare} className="mr-2" />
										<span className="w-1/3 text-right">{item.note}</span>
									</div>
								</div>
							) : (
								<div key={`placeholder-${idx}`} className="py-1 border-y-2">
									<div className="flex justify-between text-transparent">
										<span className="w-2/5">-</span>
										<span className="w-1/5 text-center">-</span>
										<span className="w-1/3 text-right">-</span>
									</div>
									<div className="text-transparent">
										<span className="w-1/3 text-right">-</span>
									</div>
								</div>
							)
						)}

						{extraItemCount <= 0 && <div className="pt-1 text-xs text-gray-400 text-transparent">-</div>}
						{extraItemCount > 0 && !showDetails && (
							<div className="pt-1 text-xs text-gray-400">+{extraItemCount} more</div>
						)}

						{showDetails &&
							items.slice(3).map((item, idx) => (
								<div key={`extra-${idx}`}>
									<div className="flex justify-between py-1 animate-fade-in">
										<span className="truncate w-2/5">{item.name}</span>
										<span className="w-1/5 text-center">x{item.qty}</span>
										<span className="w-1/3 text-right">{item.price}</span>
									</div>
									<div className="text-gray-400">
										<FontAwesomeIcon icon={faPenToSquare} className="mr-2" />
										<span className="w-1/3 text-right">{item.note}</span>
									</div>
								</div>
							))}
					</div>

					{/* Total */}
					<div className="flex justify-between text-base font-semibold pt-2">
						<span>Total</span>
						<span>{total_amount}</span>
					</div>

					{/* Buttons */}
					<div
						className={clsx("grid gap-3 pt-2 text-sm", status === 2 || status === 3 ? "grid-cols-1" : "grid-cols-2")}
					>
						<Button
							variant="custom"
							size="custom"
							base="justLayout"
							className={clsx(
								"bg-gray-100 text-gray-700 rounded-lg py-2 font-semibold gap-2 transition",
								extraItemCount > 0 ? "opacity-100 hover:bg-gray-200 active:bg-gray-300" : "opacity-30"
							)}
							onClick={handleShowDetails}
						>
							<FontAwesomeIcon icon={faCircleInfo} />
							{showDetails ? "Hide Details" : "See Details"}
						</Button>
						{status === 1 && (
							<div className="flex gap-1 justify-evenly">
								<Button
									variant="danger"
									size="custom"
									className="w-1/2 rounded-lg py-2"
									onClick={() => {
										setShowConfirm(true);
										setConfirmType("cancel");
									}}
									disabled={loading}
								>
									<FontAwesomeIcon icon={faCancel} className="text-lg font-bold" />
								</Button>
								<Button
									variant="success"
									size="custom"
									className="w-1/2 rounded-lg py-2"
									onClick={() => {
										setShowConfirm(true);
										setConfirmType("complete");
									}}
									disabled={loading}
								>
									<FontAwesomeIcon icon={faCheck} className="text-lg font-bold" />
								</Button>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* ✅ Compact layout (mobile) */}
			<div className="block sm:hidden">
				<div className="bg-white rounded-xl shadow p-3 w-full text-sm">
					{/* Header row */}
					<div className="flex justify-between items-center">
						<span className="font-bold">{orderNumber}</span>
						<span className={clsx("text-xs px-2 py-0.5 rounded-full font-semibold", statusVariants[status])}>
							{statuses[status]}
						</span>
					</div>
					<div className="flex justify-between text-xs text-gray-500">
						<span>{type}</span>
						<span>{date}</span>
					</div>

					{/* Items inline */}
					<div className="mt-1 text-xs text-gray-600 truncate">
						{showDetails ? (
							<>
								<div className="border-t-2"></div>
								{items.map((item, idx) => (
									<div key={idx} className="py-1 border-b-2 border-opacity-">
										<div className="flex justify-between">
											<span className="truncate w-2/5">{item.name}</span>
											<span className="w-1/5 text-center">x{item.qty}</span>
											<span className="w-1/3 text-right">{item.price}</span>
										</div>
										<div className="text-gray-400">
											<FontAwesomeIcon icon={faPenToSquare} className="mr-2" />
											<span className="w-1/3 text-right">{item.note}</span>
										</div>
									</div>
								))}
							</>
						) : (
							items.map((item, i) => (
								<span key={i}>
									{item.qty}× {item.name}
									{i < items.length - 1 && ", "}
								</span>
							))
						)}
					</div>

					{/* Footer row */}
					<div className="flex justify-between items-center mt-2">
						<span className="font-semibold">{total_amount}</span>
						<div className="flex gap-1">
							<Button
								variant="custom"
								size="custom"
								className={`px-2 py-1 rounded bg-gray-100 text-xs ${
									items.length > 0 ? "opacity-100 hover:bg-gray-200 active:bg-gray-300" : "opacity-30"
								}`}
								onClick={handleShowDetails}
							>
								<FontAwesomeIcon icon={faCircleInfo} />
							</Button>
							{status === 1 && (
								<>
									<Button
										variant="danger"
										size="custom"
										className="px-2 py-1 rounded text-xs"
										onClick={() => {
											setShowConfirm(true);
											setConfirmType("cancel");
										}}
										disabled={loading}
									>
										<FontAwesomeIcon icon={faCancel} />
									</Button>
									<Button
										variant="success"
										size="custom"
										className="px-2 py-1 rounded text-xs"
										onClick={() => {
											setShowConfirm(true);
											setConfirmType("complete");
										}}
										disabled={loading}
									>
										<FontAwesomeIcon icon={faCheck} />
									</Button>
								</>
							)}
						</div>
					</div>
				</div>
			</div>

			<ConfirmModal
				title="Confirmation"
				description={`Apakah anda yakin untuk ${
					confirmType === "complete" ? "menyelesaikan " : "membatalkan "
				} pesanan ini?`}
				confirmButtonTag="Ya"
				cancelButtonTag="Tidak"
				confirmType="submit"
				visible={showConfirm}
				confirmCallback={onConfirm}
				cancelCallback={() => setShowConfirm(false)}
			/>
		</>
	);
}
