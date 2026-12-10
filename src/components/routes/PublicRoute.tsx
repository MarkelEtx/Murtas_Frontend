import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";

function PublicRoute() {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Comprobando sesión...</p>;
    }

    if (isAuthenticated) {
        if (!user?.jugador) {
            return <Navigate to="/seleccion-jugador" replace />;
        }
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default PublicRoute;