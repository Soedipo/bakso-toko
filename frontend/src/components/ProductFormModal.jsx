import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { ProductSchema } from "../constants/schema";
import { Input } from "./Input";
import { LoadingSpinner } from "./LoadingSpinner";
import { useCreateProduct } from "../hooks/product/useCreateProduct";
import { useEditProduct } from "../hooks/product/useEditProduct";
import useStore from "../hooks/store/useStore";

export const ProductFormModal = ({
	mode = "create", // "create" | "edit"
	initialData = null,
	categories = [],
	onSuccess,
	onClose,
}) => {
	const isEdit = mode === "edit";

	const { user } = useStore((state) => state);
	const { addProduct, loading: loadingCreate } = useCreateProduct({ onSuccess, onClose });
	const { editProduct, loading: loadingEdit } = useEditProduct({ onSuccess, onClose });

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(ProductSchema),
		defaultValues: {
			category_name: "",
			...(initialData || {}),
		},
	});

	// Reset form with initial data when edit
	useEffect(() => {
		if (isEdit && initialData) {
			reset(initialData);
		}
	}, [initialData, isEdit, reset]);

	const onSubmit = async (data) => {
		if (isEdit) {
			editProduct(initialData.uuid, data); // assume uuid is passed in `initialData`
		} else {
			addProduct(data, reset);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="text-xs space-y-3 2xl:text-base 2xl:space-y-5">
			<div className="space-y-1">
				<label className="font-medium">Product Name</label>
				<Input type="text" placeholder="Enter name" {...register("name")} />
				{errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Description</label>
				<Input type="text" placeholder="Enter description" {...register("description")} />
				{errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Price</label>
				<Input type="number" step="any" placeholder="Enter price" {...register("price")} />
				{errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Stock Quantity</label>
				<Input type="number" placeholder="Enter stock" {...register("stock_quantity")} />
				{errors.stock_quantity && <p className="text-red-500 text-sm">{errors.stock_quantity.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Category</label>
				<Input
					type="select-option"
					options={categories
						.filter((c) => c.name.toLowerCase() !== "all")
						.map((c) => ({
							label: c.name,
							value: c.name,
						}))}
					{...register("category_name")}
				/>
				{errors.category_name && <p className="text-red-500 text-sm">{errors.category_name.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Image</label>
				{isEdit && initialData?.image && (
					<img
						src={import.meta.env.VITE_IMAGE_URL + initialData.image + "?t=" + user?.token}
						alt="Current"
						className="h-20 w-20 object-cover border rounded-md mt-2"
					/>
				)}
				<Input type="file" accept="image/*" {...register("imageFile")} />
				{errors.imageFile && <p className="text-red-500 text-sm">{errors.imageFile.message}</p>}
			</div>

			<button
				type="submit"
				disabled={loadingCreate || loadingEdit}
				className="w-full bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white font-semibold transition flex justify-center items-center gap-2"
			>
				<LoadingSpinner loading={loadingCreate || loadingEdit} />
				<span>{isEdit ? "Update Product" : "Save Product"}</span>
			</button>
		</form>
	);
};
