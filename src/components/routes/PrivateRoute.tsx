import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";

function PrivateRoute() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Comprobando sesión...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default PrivateRoute;