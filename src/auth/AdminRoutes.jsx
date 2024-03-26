import React from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function AdminRoute() {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!loading && !isAdmin) {
    return <Navigate to={"/main"} replace />;
  }
  return <Outlet />;
}

export default AdminRoute;
