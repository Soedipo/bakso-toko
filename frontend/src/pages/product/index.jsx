import React, { useState } from "react";
import { SideNav } from "../../components/SideNav";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd } from "@fortawesome/free-solid-svg-icons/faAdd";
import { TableColumn } from "../../components/TableColumn";
import { productFields } from "../../constants/product";
import useGetProducts from "../../hooks/store/useGetProducts";
import { ProductList } from "../../components/ProductList";

const Product = () => {
	const [order, setOrder] = useState("desc");
	const { products, loadingProduct } = useGetProducts();
	const tableColumns = productFields.filter((field) => field.showInTable);
	if (order) {
		console.log(order);
	} // Must be deleted

	return (
		<>
			<SideNav />
			<div className="flex bg-zinc-900 min-h-screen">
				{/* Main Content */}
				<div className="expense-tracker ml-64 w-11/12 flex flex-col items-center gap-6 p-4 bg-zinc-700 min-h-screen text-white">
					<h1 className="text-3xl font-bold text-center mb-6 mt-6">Produk</h1>

					<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6">
						{/* Table */}
						{/* Header */}
						<div className="flex justify-between items-center mb-4">
							<h3 className="text-xl font-semibold text-zinc-300">List Produk</h3>
							<button
								className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition flex items-center gap-2"
								// onClick={!showTransactionForm ? onAddTransaction : undefined}
							>
								<FontAwesomeIcon icon={faAdd} />
								<span className="text-zinc-300"> Tambah Produk</span>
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
                  )}*/}

								{/* Product list */}
								{loadingProduct ? (
									<div className="text-center py-4 text-zinc-400">Loading products...</div>
								) : products.length === 0 ? (
									<div className="text-center py-4 text-zinc-400">No products found.</div>
								) : (
									<ProductList products={products} tableColumns={tableColumns} />
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default Product;
