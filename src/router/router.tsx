import { createBrowserRouter, Navigate } from "react-router";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import PrivateRoute from "../components/routes/PrivateRoute";
import PublicRoute from "../components/routes/PublicRoute";
import AdminRoute from "../components/routes/AdminRoute";
import PrivateLayout from "../layouts/PrivateLayout/PrivateLayout";
import SeleccionJugador from "../pages/SeleccionJugador/SeleccionJugador";
import SeleccionJugadorRoute from "../components/routes/SeleccionJugadorRoute";
import Jugadores from "../pages/Jugadores/Jugadores";
import TiposMultas from "../pages/TiposMultas/TiposMultas";
import HistorialPage from "../pages/Historial/Historial";
import MisMultas from "../pages/MisMultas/MisMultas";
import Multas from "../pages/Multas/Multas";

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
                    { path: "/jugadores", element: <Jugadores /> },
                    { path: "/mis-multas", element: <MisMultas /> },
                    {element:<AdminRoute/>,
                        children:[
                            { path: "/dashboard", element: <Dashboard /> },
                            { path: "/tipos-multas", element: <TiposMultas /> },
                            { path: "/historial", element: <HistorialPage /> },
                            { path: "/multas", element: <Multas /> }
                        ]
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