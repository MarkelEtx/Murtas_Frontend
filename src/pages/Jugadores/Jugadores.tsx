import { useEffect, useState } from "react";
import JugadorCard from "../../components/jugadores/JugadorCard";
import styles from "./Jugadores.module.css";
import { getJugadores } from "../../services/jugadorService";
import type { Jugador } from "../../types/jugador";
import { POSICIONES_RUGBY } from "../../constants/posicionesRugby";

function Jugadores() {
    const [jugadores, setJugadores] = useState<Jugador[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarJugadores = async () => {
            try {
                const data = await getJugadores();
                setJugadores(data);
            } catch {
                setError("No se pudieron cargar los jugadores");
            } finally {
                setLoading(false);
            }
        };

        cargarJugadores();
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

            <div className={styles.listaJugadores}>
                {jugadores.map((jugador) => (
                    <JugadorCard
                        key={jugador.id}
                        nombre={jugador.nombre}
                        dorsal={jugador.dorsal}
                        posicion={POSICIONES_RUGBY[jugador.posicion] ?? 'Sin Posición'}
                        capitan={jugador.capitan}
                        activo={jugador.activo}
                    />
                ))}
            </div>
        </div>
    );
}

export default Jugadores;