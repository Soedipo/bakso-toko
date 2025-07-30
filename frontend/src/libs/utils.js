import useStore from "../hooks/store/useStore";

// checkAuth.js
export const checkAuth = (status = "") => {
	const userStore = useStore.getState();

	if (status === "auth_failed" || !userStore.user) {
		// note: you must get the store outside of a hook
		console.log(userStore.user);
		if (userStore.user) {
			userStore.signOut();
			localStorage.removeItem("user");
		}
		// window.location.reload();
	}
};

export const filterProducts = (products, selectedCategory, searchTerm) => {
	return products
		.filter((item) => (selectedCategory === "All" ? true : item.category_name === selectedCategory))
		.filter((item) => item?.name?.toLowerCase().includes(searchTerm.toLowerCase()))
		.sort((a, b) => a.name.localeCompare(b.name));
};

export const formatCurrency = (amount, currency) => {
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency: currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(amount);
};

export const formatDate = (isoString) => {
	const d = new Date(isoString);
	return d.toLocaleDateString("id-ID", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
};
