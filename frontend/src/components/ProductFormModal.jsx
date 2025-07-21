import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import { ProductSchema } from "../constants/schema";
import api from "../libs/apiCall";
import { Input } from "./Input";
import { LoadingSpinner } from "./LoadingSpinner";

export const ProductFormModal = ({ categories = [], onSuccess, onClose }) => {
	const [loading, setLoading] = useState(false);

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(ProductSchema),
		defaultValues: { category_name: "" },
	});

	const onSubmit = async (data) => {
		const payload = {
			name: data.name,
			description: data.description,
			price: parseFloat(data.price),
			stock_quantity: parseInt(data.stock_quantity, 10),
			category_name: data.category_name,
		};

		try {
			setLoading(true);
			const { data: res } = await api.post("/product/add", data);

			if (res?.data?.productId && data.imageFile?.[0]) {
				try {
					const formData = new FormData();
					formData.append("productId", res?.data?.productId);
					formData.append("image", data.imageFile[0]);

					await api.post(`product/upload-image`, formData, {
						headers: { "Content-Type": "multipart/form-data" },
					});
					toast.success("Product created successfully");
				} catch (imageErr) {
					// Rollback: delete the product
					await api.delete(`/product/delete/${res.data.productId}`);
					toast.error("Failed to upload image: " + (imageErr?.response?.data?.message || imageErr.message));
				}
			}

			onSuccess?.();
			reset();
			onClose?.();
		} catch (error) {
			toast.error(error?.response?.data?.message || error.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
				<Input type="number" placeholder="Enter price" {...register("price")} />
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
					options={[
						...categories
							.filter((c) => c.name.toLowerCase() !== "all")
							.map((c) => ({
								label: c.name,
								value: c.name,
							})),
					]}
					{...register("category_name")}
				/>
				{errors.category_name && <p className="text-red-500 text-sm">{errors.category_name.message}</p>}
			</div>

			<div className="space-y-1">
				<label className="font-medium">Image</label>
				<Input type="file" accept="image/*" {...register("imageFile")} />
				{errors.imageFile && <p className="text-red-500 text-sm">{errors.imageFile.message}</p>}
			</div>

			<button
				type="submit"
				disabled={loading}
				className="w-full bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white font-semibold transition flex justify-center items-center gap-2"
			>
				<LoadingSpinner loading={loading} />
				<span>Save Product</span>
			</button>
		</form>
	);
};
