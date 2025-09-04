import React, { useEffect, useRef } from "react";
import { Button } from "./Button";
import { LoadingSpinner } from "./LoadingSpinner";

export const ConfirmModal = ({
	title = "",
	description = "",
	confirmType = "button",
	cancelType = "button",
	confirmButtonTag = "Confirm",
	cancelButtonTag = "Cancel",
	visible = false,
	confirmCallback = () => {},
	cancelCallback = () => {},
	widthClass = "w-96", // e.g., "w-96", "w-[500px]"
	isLoading = false,
}) => {
	const modalRef = useRef(null);

	// Close on ESC key
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				cancelCallback();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [cancelCallback]);

	// Click outside to close
	useEffect(() => {
		const handleClickOutside = (e) => {
			if (modalRef.current && !modalRef.current.contains(e.target)) {
				cancelCallback();
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [cancelCallback]);

	return (
		<div
			className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 ${
				visible ? "opacity-100" : "opacity-0 pointer-events-none"
			}`}
		>
			<div
				ref={modalRef}
				className={`bg-white p-6 rounded shadow-lg text-center relative transform transition-transform duration-300 ${
					visible ? "scale-100" : "scale-95"
				} ${widthClass}`}
			>
				<h3 className="text-xl font-semibold mb-4 text-gray-900">{title}</h3>
				<p className="mb-6 text-gray-800">{description}</p>
				<div className="flex justify-center gap-2">
					{isLoading ? (
						<LoadingSpinner className="text-gray-800" />
					) : (
						<>
							<Button variant="danger" type={cancelType} onClick={cancelCallback}>
								{cancelButtonTag}
							</Button>
							<Button variant="success" type={confirmType} onClick={confirmCallback}>
								{confirmButtonTag}
							</Button>
						</>
					)}
				</div>
			</div>
		</div>
	);
};
