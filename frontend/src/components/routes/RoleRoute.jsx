import { Navigate } from "react-router-dom";
import useStore from "../../hooks/store/useStore";

export default function RoleRoute({ allowedRoles, children }) {
	const { user } = useStore((state) => state);
	if (!allowedRoles.includes(user.role)) {
		return <Navigate to="/" replace />;
	}
	return children;
}
