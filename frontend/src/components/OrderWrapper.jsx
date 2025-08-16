import React from "react";
import PaymentCard from "./PaymentMethodCard";

export default function PaymentWrapper({ methods, selectedMethod, setSelectedMethod }) {
	return (
		<div className="grid grid-cols-2 gap-4">
			{methods.map((method) => (
				<PaymentCard
					key={method.uuid}
					method={method}
					selectedMethod={selectedMethod}
					setSelectedMethod={setSelectedMethod}
				/>
			))}
		</div>
	);
}
