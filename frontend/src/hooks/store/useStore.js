import { create } from "zustand";
import { setAuthToken } from "../../libs/apiCall";

const savedUser = JSON.parse(localStorage.getItem("user") ?? "null");

// Initialize axios token immediately
if (savedUser?.token) {
	setAuthToken(savedUser.token);
}

const useStore = create((set) => ({
	user: JSON.parse(localStorage.getItem("user") ?? null),

	setCredentials: (user) => {
		localStorage.setItem("user", JSON.stringify(user));
		setAuthToken(user.token);
		set({ user });
	},
	signOut: () => {
		localStorage.removeItem("user");
		setAuthToken(null);
		set({ user: null });
	},
}));

export default useStore;
