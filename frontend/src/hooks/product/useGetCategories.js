import { useEffect, useState } from "react";
import { checkAuth } from "../../libs/utils";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import { notify } from "../../libs/notify";

const useGetCategories = () => {
	const [categories, setCategories] = useState([]);
	const [loadingFilter, setLoadingFilter] = useState(false);
	var rendered = false;

	const fetchCategories = async () => {
		try {
			setLoadingFilter(true);
			const { data: res } = await api.get("/product/category");
			setCategories([{ name: "All" }, ...(res.data || [])]);
		} catch (error) {
			notify({
				mode: "error",
				title: "Fetching categories failed",
				description: error?.response?.data?.message || error.message,
			});
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoadingFilter(false);
		}
	};

	useEffect(() => {
		if (rendered) return;
		rendered = true;

		fetchCategories();
	}, []);

	return {
		categories,
		loadingFilter,
		reloadCategory: fetchCategories, // if you ever want to re-fetch
	};
};

export default useGetCategories;
