import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/is_authenticated";
type UserRole = "ADMIN" | "MERCHANT";

interface ProtectedRouteProps {
  allowedRoles: UserRole[];
}

export default function ProtectedRoute({  allowedRoles}: ProtectedRouteProps) {

  const location = useLocation();

  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Logged in, but wrong role
  if (!allowedRoles.includes(user.role)) {
    if (user.role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }

    if (user.role === "MERCHANT") {
      return <Navigate to="/merchant" replace />;
    }

    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}