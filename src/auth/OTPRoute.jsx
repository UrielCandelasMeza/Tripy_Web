import React from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function OTPRoute() {
  const { isOnProcessing, loading } = useAuth();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!loading && !isOnProcessing) {
    return <Navigate to={"/main"} replace />;
  }

  return <Outlet />;
}

export default OTPRoute;
