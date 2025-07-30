// components/CategoryFormModal.jsx
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./Input";
import { LoadingSpinner } from "./LoadingSpinner";
import { CategorySchema } from "../constants/schema";
import { useEditCategory } from "../hooks/product/useEditCategory";
import { useCreateCategory } from "../hooks/product/useCreateCategory";

export const CategoryFormModal = ({ mode = "create", initialData = null, onSuccess, onClose }) => {
	const isEdit = mode === "edit";

	const { addCategory, loading: loadingCreate } = useCreateCategory({ onSuccess, onClose });
	const { editCategory, loading: loadingEdit } = useEditCategory({ onSuccess, onClose });

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		resolver: zodResolver(CategorySchema),
		defaultValues: {
			name: "",
			...(initialData || {}),
		},
	});

	useEffect(() => {
		if (isEdit && initialData) {
			reset(initialData);
		}
	}, [initialData, isEdit, reset]);

	const onSubmit = (data) => {
		if (isEdit) {
			editCategory(initialData.uuid, data);
		} else {
			addCategory(data, reset);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="text-xs space-y-3 2xl:text-base 2xl:space-y-5">
			<div className="space-y-1">
				<label className="font-medium">Category Name</label>
				<Input type="text" placeholder="Enter name" {...register("name")} />
				{errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
			</div>

			<button
				type="submit"
				disabled={loadingCreate || loadingEdit}
				className="w-full bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white font-semibold transition flex justify-center items-center gap-2"
			>
				<LoadingSpinner loading={loadingCreate || loadingEdit} />
				<span>{isEdit ? "Update Category" : "Save Category"}</span>
			</button>
		</form>
	);
};
