import { useEffect, useState } from "react";
import JugadorCard from "../../components/jugadores/JugadorCard/JugadorCard";
import styles from "./Jugadores.module.css";
import { getJugadores } from "../../services/jugadorService";
import type { Jugador } from "../../types/jugador";
import { POSICIONES_RUGBY } from "../../constants/posicionesRugby";
import BarraFiltros from "../../components/comunes/barraFiltros/BarraFiltros";
import Modal from "../../components/comunes/modal/Modal";
import FormularioJugador from "../../components/jugadores/FormularioJugador/FormularioJugador";
import { useAuth } from "../../hooks/useAuth";
import FormularioPersona from "../../components/persona/FormularioPersona/FormularioPersona";

type FiltroEstado = "activos" | "todos" | "inactivos";

function Jugadores() {
    const [jugadores, setJugadores] = useState<Jugador[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { user } = useAuth();
    const esCapitan = user?.jugador?.capitan === true;
    const [modalAbierto, setModalAbierto] = useState(false);
    const [modalPersonaAbierto, setModalPersonaAbierto] = useState(false);


    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>("activos");
    const totalActivos = jugadores.filter(jugador => jugador.activo === true).length;
    const totalInactivos = jugadores.filter(jugador => jugador.activo === false).length;
    const totalJugadores = jugadores.length;

    const jugadoresFiltrados = jugadores.filter((jugador) => {
        const coincideNombre = jugador.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideEstado =
            filtroEstado === "todos" ||
            (filtroEstado === "activos" && jugador.activo === true) ||
            (filtroEstado === "inactivos" && jugador.activo === false);

        return coincideNombre && coincideEstado;
    });

    useEffect(() => {
        const controller = new AbortController();
        const cargarJugadores = async () => {
            try {
                const data = await getJugadores(controller.signal);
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
        };

        cargarJugadores();
        return () => {
            controller.abort();
        };
    }, []);

    if (loading) {
        return <p>Cargando jugadores...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className={styles.contenedor}>
            <h1>Jugadores</h1>
            <BarraFiltros
                busqueda={busqueda}
                onBusquedaChange={setBusqueda}
                filtroSeleccionado={filtroEstado}
                onFiltroChange={(valor) => setFiltroEstado(valor as FiltroEstado)}
                opciones={[
                    { valor: "activos", etiqueta: "Activos", cantidad: totalActivos, color: "#16a34a" },
                    { valor: "inactivos", etiqueta: "Inactivos", cantidad: totalInactivos, color: "#dc2626" },
                    { valor: "todos", etiqueta: "Todos", cantidad: totalJugadores, color: "#004fb9" }
                ]}
            />
            <div className={styles.botonesCreacion}>
                {esCapitan && (
                    <>
                        <button
                            type="button"
                            className={styles.botonCrear}
                            onClick={() => setModalAbierto(true)}
                        >
                            + CREAR JUGADOR
                        </button>

                        <button
                            type="button"
                            className={styles.botonCrear}
                            onClick={() => setModalPersonaAbierto(true)}
                        >
                            + CREAR PERSONA
                        </button>
                    </>
                )}
            </div>

            <div className={styles.listaJugadores}>
                {jugadoresFiltrados.map((jugador) => (
                    <JugadorCard
                        key={jugador.id}
                        nombre={jugador.nombre}
                        dorsal={jugador.dorsal}
                        posicion={POSICIONES_RUGBY[jugador.posicion] ?? 'Sin Posición'}
                        capitan={jugador.capitan}
                        activo={jugador.activo}
                        apodo={jugador.apodo}
                    />
                ))}
            </div>
            {modalAbierto && (
                <Modal
                    abierto={modalAbierto}
                    onCerrar={() => setModalAbierto(false)}
                    titulo="Crear nuevo jugador"
                >
                    <FormularioJugador
                        onCancelar={() => setModalAbierto(false)}
                        onCreado={(nuevoJugador) => {
                            setJugadores((actuales) => [...actuales, nuevoJugador]);
                        }}
                    />
                </Modal>
            )}
            {modalPersonaAbierto && (
                <Modal
                    abierto={modalPersonaAbierto}
                    onCerrar={() => setModalPersonaAbierto(false)}
                    titulo="Registrar nueva persona"
                >
                    <FormularioPersona
                        onCancelar={() => setModalPersonaAbierto(false)}
                        onCreada={() => {
                            setModalPersonaAbierto(false);
                        }}
                    />
                </Modal>
            )}
        </div>
    );
}

export default Jugadores;