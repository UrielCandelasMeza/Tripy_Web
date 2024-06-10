import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function ProgrammerRoute() {
	const { isProgrammer, loading } = useAuth();

	if (loading) {
		return <h1>Loading...</h1>;
	}

	if (!loading && !isProgrammer) {
		return <Navigate to={"/main"} replace />;
	}
	return <Outlet />;
}

export default ProgrammerRoute;
