import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";

function PublicRoute() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Comprobando sesión...</p>;
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default PublicRoute;