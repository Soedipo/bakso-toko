import { useEffect, useState } from "react";
import { checkAuth } from "../../libs/utils";
import { toast } from "sonner";
import api from "../../libs/apiCall";

const useGetCategories = () => {
	const [categories, setCategories] = useState([]);
	const [loadingFilter, setLoadingFilter] = useState(false);

	const fetchCategories = async () => {
		try {
			setLoadingFilter(true);
			const { data: res } = await api.get("/product/category");
			setCategories([{ name: "All" }, ...(res.data || [])]);
		} catch (error) {
			toast.error(error?.response?.data?.message || error.message);
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoadingFilter(false);
		}
	};

	useEffect(() => {
		fetchCategories();
	}, []);

	return {
		categories,
		loadingFilter,
		reloadCategory: fetchCategories, // if you ever want to re-fetch
	};
};

export default useGetCategories;
