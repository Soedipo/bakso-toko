import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faMultiply, faTrash } from "@fortawesome/free-solid-svg-icons";
//
import { TableColumn } from "../../components/TableColumn";
import { ProductList } from "../../components/ProductList";
import { productFields } from "../../constants/product";
import { ProductFormModal } from "../../components/ProductFormModal";
import { LoadingSpinner } from "../../components/LoadingSpinner";
//
import useGetProducts from "../../hooks/product/useGetProducts";
import useGetCategories from "../../hooks/product/useGetCategories";
import { useDeleteProduct } from "../../hooks/product/useDeleteProduct";
import { ConfirmModal } from "../../components/ConfirmModal";

const Product = () => {
	const tableColumns = productFields.filter((field) => field.showInTable);

	const { products, loadingProduct, reloadProduct } = useGetProducts();
	const { categories, loadingCategories } = useGetCategories();
	const { deleteProduct, deleteProductBulk } = useDeleteProduct({ onSuccess: reloadProduct });

	const [order, setOrder] = useState("desc");
	const [showProductForm, setShowProductForm] = useState(false);
	const [onConfirmDelete, setOnConfirmDelete] = useState(false);
	const [editingProduct, setEditingProduct] = useState(null);
	const [deletingProduct, setDeletingProduct] = useState(null);
	const [selectedIds, setSelectedIds] = useState([]);

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((uuid) => uuid !== id) : [...prev, id]));
	};

	const onDeleteProduct = (product) => {
		if (Array.isArray(product)) {
			deleteProductBulk(product);
		} else {
			deleteProduct(product);
		}
	};

	const handleDelete = (product) => {
		setDeletingProduct(product); // pass selected product object
		setOnConfirmDelete(true);
	};

	const handleEdit = (product) => {
		setEditingProduct(product); // pass selected product object
		setShowProductForm(true);
	};

	const confirmDeleteModal = {
		title: "Confirmation",
		description: "Are you sure you want to delete this product?",
		confirmCallback: () => {
			onDeleteProduct(deletingProduct);
			setOnConfirmDelete(false);
		},
		cancelCallback: () => {
			setOnConfirmDelete(false);
		},
	};

	return (
		<>
			<h1 className="text-3xl font-bold text-center mb-6 mt-6">Produk</h1>
			<div className="w-full bg-zinc-800 shadow-md rounded-lg p-6">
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
							<button
								className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
								onClick={() => {
									setShowProductForm(false);
									setEditingProduct(null);
								}}
							>
								<FontAwesomeIcon icon={faMultiply} size="lg" />
							</button>

							<h2 className="text-xl font-bold mb-6">{editingProduct ? "Edit Product" : "Tambah Produk"}</h2>

							<ProductFormModal
								mode={editingProduct ? "edit" : "create"}
								initialData={editingProduct}
								categories={categories}
								onSuccess={() => {
									reloadProduct();
									setShowProductForm(false);
									setEditingProduct(null);
								}}
								onClose={() => {
									setShowProductForm(false);
									setEditingProduct(null);
								}}
							/>
						</div>
					</div>
				)}

				<div className="text-lg overflow-x-auto overflow-y-scroll rounded">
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
								handleDelete={handleDelete}
								handleEdit={handleEdit}
							/>
						)}
					</div>
				</div>

				<ConfirmModal
					title={confirmDeleteModal.title}
					description={confirmDeleteModal.description}
					visible={onConfirmDelete}
					confirmCallback={confirmDeleteModal.confirmCallback}
					cancelCallback={confirmDeleteModal.cancelCallback}
				/>
			</div>
		</>
	);
};

export default Product;
