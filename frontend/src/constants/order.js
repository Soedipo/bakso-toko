export const orderDashboardFields = [
	// { key: "uuid", title: "ID Transaksi", type: "text", width: "w-[20%]", showInTable: true },
	// { key: "user_name", title: "Pembeli", type: "text", width: "w-[15%]", showInTable: true },
	{ key: "order_number", title: "Order Number", type: "string", width: "w-1/4 md:flex-grow md:w-[10%]", showInTable: true },
	{ key: "order_type", title: "Dine-in/Takeaway", type: "string", width: "flex-grow w-[10%] hidden md:block", showInTable: true },
	{ key: "total_amount", title: "Total Pembayaran", type: "price", width: "w-1/4 md:w-[15%]", showInTable: true },
	{ key: "payment_method", title: "Metode Pembayaran", type: "text", width: "w-[15%] hidden md:block", showInTable: true },
	{ key: "status", title: "Status", type: "badge", width: "w-1/4 md:w-[10%]", showInTable: true },
	{ key: "cashier_name", title: "Cashier Name", type: "badge", width: "w-[10%] hidden md:block", showInTable: true },
	{ key: "createdat", title: "Tanggal", type: "date", width: "w-1/4 md:w-[15%]", showInTable: true },
];
