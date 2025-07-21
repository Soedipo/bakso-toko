import { useEffect } from "react";
import useStore from "../../hooks/store/useStore";
import { setAuthToken } from "../../libs/apiCall";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoot() {
	const { user } = useStore((state) => state);

	if (!user) {
		return <Navigate to="/login" replace />;
	}

	return <Outlet />;
}
