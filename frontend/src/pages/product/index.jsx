import React, { useState } from "react";
import { SideNav } from "../../components/SideNav";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faCancel, faCross, faMultiply, faTrash } from "@fortawesome/free-solid-svg-icons";
import { TableColumn } from "../../components/TableColumn";
import { ProductList } from "../../components/ProductList";
import { productFields } from "../../constants/product";
import useGetProducts from "../../hooks/store/useGetProducts";
import useGetCategories from "../../hooks/store/useGetCategories";
import { ProductFormModal } from "../../components/ProductFormModal";
import { LoadingSpinner } from "../../components/LoadingSpinner";

const Product = () => {
	const [order, setOrder] = useState("desc");
	const [showProductForm, setShowProductForm] = useState(false);
	const { products, loadingProduct, reloadProduct } = useGetProducts();
	const { categories, loadingCategories } = useGetCategories();
	const [selectedIds, setSelectedIds] = useState([]);
	const tableColumns = productFields.filter((field) => field.showInTable);

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((uuid) => uuid !== id) : [...prev, id]));
	};

	return (
		<>
			<SideNav />
			<div className="flex bg-zinc-900 min-h-screen">
				<div className="expense-tracker ml-64 w-11/12 flex flex-col items-center gap-6 p-4 bg-zinc-700 min-h-screen text-white">
					<h1 className="text-3xl font-bold text-center mb-6 mt-6">Produk</h1>

					<div className="transactions w-full bg-zinc-800 shadow-md rounded-lg p-6">
						<div className="flex justify-between items-center mb-4">
							<h3 className="text-2xl font-semibold text-zinc-200">📦 List Produk</h3>
							<div className="flex text-lg gap-2">
								<button
									onClick={() => setShowProductForm(true)}
									className="bg-blue-600 text-white font-semibold py-2 px-4 rounded hover:bg-blue-700 transition flex items-center gap-2"
								>
									<FontAwesomeIcon icon={faAdd} />
									<span>Tambah Produk</span>
								</button>
								{selectedIds.length > 0 && (
									<button
										className="bg-red-600 text-white font-semibold py-2 px-4 rounded hover:bg-red-700 transition flex items-center gap-2"
										onClick={() => console.log("Delete selected products", selectedIds)}
									>
										<FontAwesomeIcon icon={faTrash} />
										<span>Hapus ({selectedIds.length})</span>
									</button>
								)}
							</div>
						</div>

						{showProductForm && (
							<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm px-2">
								<div className="relative bg-zinc-800 p-6 rounded-xl shadow-lg w-full max-w-lg text-white">
									{/* Close button */}
									<button
										className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
										onClick={() => setShowProductForm(false)}
									>
										<FontAwesomeIcon icon={faMultiply} size="lg" />
									</button>
									<h2 className="text-xl font-bold mb-6">Tambah Produk</h2>
									<ProductFormModal
										categories={categories}
										onSuccess={() => {
											reloadProduct();
											setShowProductForm(false);
										}}
										onClose={() => setShowProductForm(false)}
									/>
								</div>
							</div>
						)}

						<div className="text-lg overflow-x-auto border border-zinc-600 rounded">
							<div className="w-full text-left border-collapse">
								<TableColumn tableColumns={tableColumns} setOrder={setOrder} />
								{loadingProduct ? (
									<>
										<div className="text-center py-4">
											<LoadingSpinner loading={loadingProduct} className={""} /> Loading products...
										</div>
									</>
								) : (
									<ProductList
										products={products}
										tableColumns={tableColumns}
										selectedIds={selectedIds}
										toggleSelect={toggleSelect}
									/>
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
