import React, { useState } from "react";
import { SideNav } from "../components/SideNav";
import { productFields } from "../constants/product";
import { faAdd } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { TableColumn } from "../components/TableColumn";
import { AmountCard } from "../components/AmountCard";

const Dashboard = () => {
	const tableColumns = productFields.filter((field) => field.showInTable);
	const [order, setOrder] = useState("desc");
	var currentBalance = 1000; // Example value
	var income = 500; // Example value
	var expense = 300; // Example value

	if (order) {
		console.log(order);
	} // Must be deleted

	return (
		<>
			{/* Main Content */}
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">Overview</h1>

			{/* Balance & Summary */}
			<div className="info-container flex w-full max-w-3xl">
				<div className="flex justify-center gap-6 w-full">
					<AmountCard text="Current Balance" amount={"Rp" + currentBalance} />
					<AmountCard text="Income" amount={"+Rp" + income} color="green" />
					<AmountCard text="Expense" amount={"-Rp" + expense} color="red" />
				</div>
			</div>

			<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6">
				{/* Table */}
				{/* Header */}
				<div className="flex justify-between items-center mb-4">
					<h3 className="text-xl font-semibold text-zinc-300">Transaction List</h3>
					<button
						className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition flex items-center gap-2"
						// onClick={!showTransactionForm ? onAddTransaction : undefined}
					>
						<FontAwesomeIcon icon={faAdd} />
						<span className="text-zinc-300"> Add Transaction</span>
					</button>
				</div>

				{/* Body */}
				<div className="overflow-x-auto">
					<div className="w-full text-left border-collapse">
						{/* Column */}
						<TableColumn tableColumns={tableColumns} setOrder={setOrder} />

						{/* <div>
										Form
										{showTransactionForm && (
											<TransactionForm formState={formState} handlers={transactionFormHandlers} categories={categories} />
										)}
						
										Transaction List
										{transactions.map((transaction, index) => (
											<TransactionList
											key={transaction.id}
											index={index}
											transaction={transaction}
											categories={categories}
											/>
										))}
										</div> */}
					</div>
				</div>
			</div>
		</>
	);
};

export default Dashboard;
