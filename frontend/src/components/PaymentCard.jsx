import React from "react";

export default function PaymentCard({ method, setSelectedMethod, selectedMethod }) {
	return (
		<div
			onClick={() => setSelectedMethod(method.uuid)}
			key={method.uuid}
			className={`flex flex-col items-center p-4 bg-white rounded shadow hover:shadow-lg transition-shadow duration-200 ${
				selectedMethod === method.uuid ? "border-2 border-blue-500" : ""
			}`}
		>
			<img src="/payment.png" alt="Payment" />
			<h2 className="text-lg font-semibold mt-4">{method.name}</h2>
		</div>
	);
}
