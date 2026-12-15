import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";

function AdminRoute() {
    const { user, isAuthenticated, loading } = useAuth();

    // COMPROBAR SI SE ESTÁ CARGANDO LA SESIÓN
    if (loading) {
        return <p>Comprobando sesión...</p>;
    }

    // COMPROBAR SI ESTÁ AUTENTICADO
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // COMPROBAR SI TIENE UN JUGADOR ASOCIADO
    if (!user?.jugador) {
        return <Navigate to="/seleccion-jugador" replace />;
    }

    // COMPROBAR SI ES CAPITÁN
    if (!user.jugador.capitan) {
        return <Navigate to="/mis-multas" replace />;
    }

    return <Outlet />;
}

export default AdminRoute;