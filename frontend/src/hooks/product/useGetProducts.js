import { useEffect, useState } from "react";
import { checkAuth } from "../../libs/utils";
import { toast } from "sonner";
import api from "../../libs/apiCall";
import { notify } from "../../libs/notify";

const useGetProducts = () => {
	const [products, setProducts] = useState([]);
	const [loadingProduct, setLoadingProduct] = useState(false);
	var rendered = false;

	const fetchProducts = async () => {
		try {
			setLoadingProduct(true);
			const { data: res } = await api.get("/product");
			setProducts(res.data || []);
		} catch (error) {
			notify({
				mode: "error",
				title: "Fetching products failed",
				description: error?.response?.data?.message || error.message,
			});
			checkAuth(error?.response?.data?.status || error.status);
		} finally {
			setLoadingProduct(false);
		}
	};

	useEffect(() => {
		if (rendered) return;
		rendered = true;

		fetchProducts();
	}, []);

	return {
		products,
		loadingProduct,
		reloadProduct: fetchProducts, // if you ever want to re-fetch
	};
};

export default useGetProducts;
