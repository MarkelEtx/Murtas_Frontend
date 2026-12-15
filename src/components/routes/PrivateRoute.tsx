import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";

function PrivateRoute() {
    const { user, isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Comprobando sesión...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!user?.jugador) {
        return <Navigate to="/seleccion-jugador" replace />;
    }

    return <Outlet />;
}

export default PrivateRoute;