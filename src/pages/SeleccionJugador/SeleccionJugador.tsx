import { useEffect, useState } from "react"
import type { Jugador } from "../../types/jugador"
import JugadorCard from "../../components/jugadores/JugadorCard/JugadorCard";
import { asociarJugador, getJugadoresDisponibles } from "../../services/jugadorService";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router";
import { POSICIONES_RUGBY } from "../../constants/posicionesRugby";
import styles from "./SeleccionJugador.module.css";

function SeleccionJugador() {
    const { refreshUser, logout } = useAuth();
    const navigate = useNavigate();
    const [jugadores, setJugadores] = useState<Jugador[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [asociando, setAsociando] = useState(false);
    const [jugadorSeleccionado, setJugadorSeleccionado] = useState<number | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        async function cargarJugadores() {
            try {
                const data = await getJugadoresDisponibles(controller.signal);
                setJugadores(data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") {
                    return;
                }
                setError("No se pudieron cargar los jugadores");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        cargarJugadores();
        return () => {
            controller.abort();
        };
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
        <main className={styles.contenedor}>
            <section className={styles.contenido}>
                <header className={styles.cabecera}>
                    <h1>¿Quién eres?</h1>
                    <p>Selecciona tu jugador para continuar.</p>
                </header>
                {error && (
                    <p className={styles.error}>{error}</p>
                )}

                {jugadores.length === 0 ? (
                    <p className={styles.sinJugadores}>
                        No hay jugadores disponibles para asociar.
                    </p>
                ) : (
                    <>
                        <div className={styles.gridJugadores}>
                            {jugadores.map((jugador) => (

                                <JugadorCard
                                    key={jugador.id}
                                    nombre={jugador.nombre}
                                    dorsal={jugador.dorsal}
                                    posicion={POSICIONES_RUGBY[jugador.posicion] ?? 'Sin Posición'}
                                    capitan={jugador.capitan}
                                    activo={jugador.activo}
                                    seleccionado={jugadorSeleccionado === jugador.id}
                                    onClick={() => setJugadorSeleccionado(jugador.id)}
                                />
                            ))}
                        </div>
                        <button
                            type="button"
                            className={styles.botonConfirmar}
                            disabled={jugadorSeleccionado === null || asociando}
                            onClick={handleSeleccionar}
                        >
                            Confirmar selección
                        </button>
                    </>
                )}


                <button
                    type="button"
                    className={styles.botonCerrarSesion}
                    onClick={handleLogout}
                    disabled={asociando}
                >
                    Cerrar sesión
                </button>
            </section>
        </main>
    )

}
export default SeleccionJugador;