import React from "react";
import { Navigate } from "react-router-dom";

function isAuthenticated() {
  return !!localStorage.getItem("admin_token");
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/signin" replace />;
  }
  return <>{children}</>;
}

export default ProtectedRoute;
