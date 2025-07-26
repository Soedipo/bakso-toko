import React, { useState } from "react";
//
import { ProductList } from "../../components/ProductList";
import { categoryFields } from "../../constants/product";
import { ProductFormModal } from "../../components/ProductFormModal";
//
import useGetCategories from "../../hooks/product/useGetCategories";
import { useDeleteProduct } from "../../hooks/product/useDeleteProduct";
import { CrudListPage } from "../../components/layout/CrudListPage";

const Category = () => {
	const tableColumns = categoryFields.filter((field) => field.showInTable);

	const { categories, loadingCategories, reloadCategory } = useGetCategories();
	const { deleteCategory, deleteCategoryBulk } = useDeleteProduct({ onSuccess: reloadCategory });

	// const [order, setOrder] = useState("desc");
	const [showCategoryForm, setShowCategoryForm] = useState(false);
	const [onConfirmDelete, setOnConfirmDelete] = useState(false);
	const [editingCategory, setEditingCategory] = useState(null);
	const [deletingCategory, setDeletingCategory] = useState(null);
	const [selectedIds, setSelectedIds] = useState([]);

	const toggleSelect = (id) => {
		setSelectedIds((prev) => (prev.includes(id) ? prev.filter((uuid) => uuid !== id) : [...prev, id]));
	};

	const onDeleteProduct = (category) => {
		if (Array.isArray(category)) {
			deleteCategoryBulk(category);
		} else {
			deleteCategory(category);
		}
	};

	const handleDelete = (category) => {
		setDeletingCategory(category); // pass selected category object
		setOnConfirmDelete(true);
	};

	const handleEdit = (category) => {
		setEditingCategory(category); // pass selected category object
		setShowCategoryForm(true);
	};

	const confirmDeleteModal = {
		title: "Confirmation",
		description: "Are you sure you want to delete this category?",
		confirmCallback: () => {
			onDeleteProduct(deletingCategory);
			setOnConfirmDelete(false);
		},
		cancelCallback: () => {
			setOnConfirmDelete(false);
		},
	};

	return (
		<>
			<CrudListPage
				title="📦 Kategori"
				entityName="Kategori"
				datas={categories}
				columns={tableColumns}
				loading={loadingCategories}
				selectedIds={selectedIds}
				toggleSelect={toggleSelect}
				onCreateClick={() => setShowCategoryForm(true)}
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
						mode={editingCategory ? "edit" : "create"}
						initialData={editingCategory}
						categories={categories}
						onSuccess={() => {
							reloadCategory();
							setShowCategoryForm(false);
							setEditingCategory(null);
						}}
						onClose={() => {
							setShowCategoryForm(false);
							setEditingCategory(null);
						}}
					/>
				)}
				showForm={showCategoryForm}
				setShowForm={setShowCategoryForm}
				formTitle={editingCategory ? "Edit Kategori" : "Tambah Kategori"}
				onConfirmDelete={onConfirmDelete}
				setOnConfirmDelete={setOnConfirmDelete}
				confirmDeleteModal={confirmDeleteModal}
			/>
		</>
	);
};

export default Category;
