import { faMoneyBills, faQrcode, faQuestionCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function PaymentMethodCard({ method, setSelectedMethod, selectedMethod }) {
	return (
		<div
			onClick={() => setSelectedMethod(method.id)}
			key={method.id}
			className={`flex flex-col items-center 2xl:p-4 p-2 bg-white rounded shadow hover:shadow-lg transition-shadow duration-200 ${
				selectedMethod === method.id ? "border-2 border-blue-500" : ""
			}`}
		>
			<FontAwesomeIcon
				className="2xl:text-3xl"
				icon={
					method.id === 1 ? faMoneyBills : method.id === 2 ? faQrcode : faQuestionCircle // fallback icon (optional)
				}
			/>
			<h2 className="2xl:text-lg font-semibold mt-4">{method.name}</h2>
		</div>
	);
}
