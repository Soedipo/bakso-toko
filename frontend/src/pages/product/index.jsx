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
import { CrudListPage } from "../../components/layout/CrudListPage";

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
			<CrudListPage
				title="📦 List Produk"
				entityName="Produk"
				datas={products}
				columns={tableColumns}
				loading={loadingProduct}
				selectedIds={selectedIds}
				toggleSelect={toggleSelect}
				onCreateClick={() => setShowProductForm(true)}
				onEditClick={handleEdit}
				onDeleteClick={handleDelete}
				renderList={({ data, toggleSelect, onEditClick, onDeleteClick, selectedIds }) => (
					<ProductList
						products={data}
						tableColumns={tableColumns}
						selectedIds={selectedIds}
						toggleSelect={toggleSelect}
						handleDelete={onDeleteClick}
						handleEdit={onEditClick}
					/>
				)}
				renderForm={() => (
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
				)}
				showForm={showProductForm}
				setShowForm={setShowProductForm}
				formTitle={editingProduct ? "Edit Produk" : "Tambah Produk"}
				onConfirmDelete={onConfirmDelete}
				setOnConfirmDelete={setOnConfirmDelete}
				confirmDeleteModal={confirmDeleteModal}
			/>
		</>
	);
};

export default Product;
