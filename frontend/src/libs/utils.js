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

export const formatCurrency = (amount, currency, { compact = false } = {}) => {
	if (compact) {
		// Handle compact format (K/M/B)
		const absAmount = Math.abs(amount);
		let formatted = amount;

		if (absAmount >= 1_000_000_000) {
			formatted = (amount / 1_000_000_000).toFixed(2) + "B";
		} else if (absAmount >= 1_000_000) {
			formatted = (amount / 1_000_000).toFixed(2) + "M";
		} else if (absAmount >= 1_000) {
			formatted = (amount / 1_000).toFixed(2) + "K";
		} else {
			formatted = amount.toFixed(2);
		}

		// Add currency symbol only (no full locale formatting)
		const symbol = new Intl.NumberFormat("id-ID", {
			style: "currency",
			currency,
			currencyDisplay: "narrowSymbol",
			minimumFractionDigits: 0,
			maximumFractionDigits: 0,
		})
			.formatToParts(1)
			.find((p) => p.type === "currency").value;

		return symbol + formatted;
	}

	// ✅ Default full format
	return new Intl.NumberFormat("id-ID", {
		style: "currency",
		currency,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(amount);
};

export const formatDate = (isoString) => {
	if (!isoString) return "";

	const d = new Date(isoString);

	const getDate = () =>
		d.toLocaleDateString("id-ID", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});

	const getLongDate = () =>
		d.toLocaleDateString("id-ID", {
			year: "numeric",
			month: "long",
			day: "numeric",
		});

	const getDay = () =>
		d.toLocaleDateString("id-ID", {
			weekday: "long",
		});

	const getMonth = () =>
		d.toLocaleDateString("id-ID", {
			month: "long",
		});

	const getYear = () =>
		d.toLocaleDateString("id-ID", {
			year: "numeric",
		});

	const getTime = () =>
		d.toLocaleTimeString("id-ID", {
			hour: "2-digit",
			minute: "2-digit",
		});

	const getFull = () =>
		d.toLocaleString("id-ID", {
			weekday: "long",
			year: "numeric",
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});

	const getFullNumeric = () =>
		d.toLocaleString("id-ID", {
			year: "numeric",
			month: "2-digit",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});

	// Create a String object (so we can add methods)
	const str = new String(getFull());
	str.getDate = getDate;
	str.getLongDate = getLongDate;
	str.getDay = getDay;
	str.getMonth = getMonth;
	str.getYear = getYear;
	str.getTime = getTime;
	str.getFull = getFull;
	str.getFullNumeric = getFullNumeric;

	return str;
};

export const getThisMonthDates = () => {
	const now = new Date();
	const year = now.getFullYear();
	const month = now.getMonth(); // 0-indexed

	// Get the last date of the month
	const lastDate = new Date(year, month + 1, 0).getDate();

	// Generate array [1, 2, ..., lastDate]
	return Array.from({ length: lastDate }, (_, i) => i + 1);
};
