import { createBrowserRouter, Navigate } from "react-router";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import PrivateRoute from "../components/routes/PrivateRoute";
import PublicRoute from "../components/routes/PublicRoute";
import PrivateLayout from "../layouts/PrivateLayout/PrivateLayout";
import SeleccionJugador from "../pages/SeleccionJugador/SeleccionJugador";
import SeleccionJugadorRoute from "../components/routes/SeleccionJugadorRoute";
import Jugadores from "../pages/Jugadores/Jugadores";
import TiposMultas from "../pages/TiposMultas/TiposMultas";

const router = createBrowserRouter([
    // RUTAS PÚBLICAS
    {
        element: <PublicRoute />,
        children: [
            {
                path: "/login",
                element: <Login />
            }
        ]
    },

    // RUTA PARA SELECCIONAR JUGADOR
    {
        element: <SeleccionJugadorRoute />,
        children: [
            {
                path: "/seleccion-jugador",
                element: <SeleccionJugador />
            }
        ]
    },

    // RUTAS PRIVADAS
    {
        element: <PrivateRoute />,
        children: [
            {
                element: <PrivateLayout />,
                children: [
                    {
                        path: "/dashboard",
                        element: <Dashboard />
                    },
                    {
                        path: "/jugadores",
                        element: <Jugadores />
                    },
                    {
                        path: "/tipos-multas",
                        element: <TiposMultas />
                    }
                    // {
                    //     path: "/multas",
                    //     element: <Multas />
                    // }
                ]
            }
        ]
    },

    // RUTA POR DEFECTO
    {
        path: "*",
        element: <Navigate to="/login" replace />
    }
]);

export default router;