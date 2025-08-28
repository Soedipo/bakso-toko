import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

export function Drawer({ show, onClose, containerClass = "", children }) {
	const [dragStartY, setDragStartY] = useState(null);
	const [dragOffset, setDragOffset] = useState(0);

	const handlePointerDown = (e) => {
		setDragStartY(e.clientY);
	};

	const handlePointerMove = (e) => {
		if (dragStartY !== null) {
			setDragOffset(Math.max(0, e.clientY - dragStartY));
		}
	};

	const handlePointerUp = () => {
		if (dragOffset > 100) {
			onClose();
		}
		setDragStartY(null);
		setDragOffset(0);
	};

	// ✅ Prevent body scroll when drawer open
	useEffect(() => {
		if (show) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
	}, [show]);

	return createPortal(
		<>
			{/* Backdrop */}
			{show && <div className="fixed inset-0 bg-black/40 z-20" onClick={onClose} />}

			{/* Drawer */}
			<div
				className={`fixed inset-x-0 bottom-0 bg-white rounded-t-2xl shadow-lg transform transition-transform duration-300 z-30 md:hidden ${
					show ? "translate-y-0" : "translate-y-full"
				}`}
				style={{
					touchAction: "none",
					transform: `translateY(${show ? dragOffset + "px" : "100%"})`,
					transition: dragStartY === null ? "transform 0.4s ease" : "transform 0.05s ease",
				}}
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
			>
				{/* Handle / Capsule */}
				<div className="flex justify-center py-3">
					<button
						onClick={onClose}
						className="w-12 h-1.5 bg-gray-400 rounded-full transition-transform active:scale-90"
					/>
				</div>

				{/* Drawer Content */}
				{children}
			</div>
		</>,
		document.body
	);
}
