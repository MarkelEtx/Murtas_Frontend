import { useEffect, useState } from "react"
import type { Jugador } from "../../types/jugador"
import { asociarJugador, getJugadoresDisponibles } from "../../services/jugadorService";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";

function SeleccionJugador() {
    const { refreshUser, logout } = useAuth();
    const navigate = useNavigate();
    const [jugadores, setJugadores] = useState<Jugador[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [asociando, setAsociando] = useState(false);
    const [jugadorSeleccionado, setJugadorSeleccionado] = useState<number | null>(null);

    useEffect(() => {
        async function cargarJugadores() {
            try {
                const data = await getJugadoresDisponibles();
                setJugadores(data);
            } catch {
                setError("No se pudieron cargar los jugadores");
            } finally {
                setLoading(false);
            }
        }

        cargarJugadores();
    }, []);

    async function handleSeleccionar() {
        if (jugadorSeleccionado === null || asociando) return;

        try {
            setAsociando(true);
            setError("");

            await asociarJugador(jugadorSeleccionado);
            await refreshUser();
            navigate("/dashboard");

        } catch {
            setError("No se pudo asociar el jugador");
        } finally {
            setAsociando(false);
        }
    }

    async function handleLogout() {
        try {
            await logout();
            navigate("/login");
        } catch {
            setError("No se pudo cerrar la sesión");
        }
    }

    if (loading) {
        return <p>Cargando jugadores...</p>;
    }

    return (
        <div>
            <h1>¿Quién eres?</h1>
            <p>Selecciona tu jugador para continuar.</p>

            {error && <p>{error}</p>}


            {jugadores.length === 0 ? (
                <p>No hay jugadores disponibles para asociar.</p>
            ) : (
                jugadores.map((jugador) => (
                    <button
                        key={jugador.id}
                        type="button"
                        disabled={asociando}
                        onClick={() => setJugadorSeleccionado(jugador.id)}
                        style={{
                            backgroundColor:
                                jugadorSeleccionado === jugador.id
                                    ? "#d1e7dd"
                                    : "white"
                        }}
                    >
                        {jugador.nombre} - #{jugador.dorsal} ({jugador.posicion})
                    </button>
                ))
            )}

            <button
                type="button"
                disabled={jugadorSeleccionado === null || asociando}
                onClick={handleSeleccionar}
            >
                Confirmar selección
            </button>

            <button
                type="button"
                onClick={handleLogout}
            >
                Cerrar sesión
            </button>
        </div>
    )

}
export default SeleccionJugador;