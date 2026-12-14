import { useEffect, useState } from "react";
import type { Multa } from "../../types/multa";
import type { Jugador } from "../../types/jugador";
import type { Temporada } from "../../types/temporada.types";
import { getMultasFiltradas } from "../../services/multaService";
import { getJugadores } from "../../services/jugadorService";
import { getTemporadas } from "../../services/temporadaService";
import styles from "./Multas.module.css";
import TarjetaMulta from "../../components/multas/TarjetaMulta/TarjetaMulta";
import Modal from "../../components/comunes/modal/Modal";
import FormularioMulta from "../../components/multas/FormularioMulta/FormularioMulta";

function Multas() {
    const [multas, setMultas] = useState<Multa[]>([]);
    const [jugadores, setJugadores] = useState<Jugador[]>([]);
    const [temporadas, setTemporadas] = useState<Temporada[]>([]);

    const [idJugador, setIdJugador] = useState("");
    const [idTemporada, setIdTemporada] = useState("");

    const [loadingFiltros, setLoadingFiltros] = useState(true);
    const [loadingMultas, setLoadingMultas] = useState(true);
    const [error, setError] = useState("");

    const [modalAbierto, setModalAbierto] = useState(false);

    useEffect(() => {

        const controller = new AbortController();

        const cargarFiltros = async () => {
            try {
                setLoadingFiltros(true);
                setError("");

                const [listaJugadores, listaTemporadas] = await Promise.all([
                    getJugadores(controller.signal),
                    getTemporadas(controller.signal)
                ]);

                setJugadores(listaJugadores);
                setTemporadas(listaTemporadas);

            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") {
                    return;
                }

                setError(
                    error instanceof Error
                        ? error.message
                        : "Error al cargar los filtros"
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoadingFiltros(false);
                }
            }
        };

        cargarFiltros();

        return () => {
            controller.abort();
        };

    }, []);

    useEffect(() => {

        const controller = new AbortController();
        const cargarMultas = async () => {
            try {
                setLoadingMultas(true);
                setError("");
                const resultado = await getMultasFiltradas(
                    idTemporada ? Number(idTemporada) : undefined,
                    idJugador ? Number(idJugador) : undefined,
                    controller.signal
                );
                setMultas(resultado);
            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") {
                    return;
                }
                setError(
                    error instanceof Error
                        ? error.message
                        : "Error al obtener las multas"
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoadingMultas(false);
                }
            }
        };
        cargarMultas();

        return () => {
            controller.abort();
        };

    }, [idTemporada, idJugador]);

    return (
        <main className={styles.contenedor}>

            <header className={styles.cabecera}>
                <h1>Multas</h1>
                <p>Consulta las multas de todos los jugadores.</p>
            </header>

            <section className={styles.filtros}>

                <div className={styles.campoFiltro}>
                    <label htmlFor="temporada">Temporada</label>
                    <select
                        id="temporada"
                        value={idTemporada}
                        onChange={(e) => setIdTemporada(e.target.value)}
                    >
                        <option value="">Todas las temporadas</option>

                        {temporadas.map((temporada) => (
                            <option key={temporada.id} value={temporada.id}>
                                {temporada.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <div className={styles.campoFiltro}>
                    <label htmlFor="jugador">Jugador</label>
                    <select
                        id="jugador"
                        value={idJugador}
                        onChange={(e) => setIdJugador(e.target.value)}
                    >
                        <option value="">Todos los jugadores</option>

                        {jugadores.map((jugador) => (
                            <option key={jugador.id} value={jugador.id}>
                                {jugador.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="button"
                    className={styles.botonMultar}
                    onClick={() => setModalAbierto(true)}
                >
                    + MULTAR
                </button>

            </section>

            {(loadingFiltros || loadingMultas) && <p>Cargando...</p>}

            {!loadingFiltros && !loadingMultas && error && (
                <p>{error}</p>
            )}

            {!loadingFiltros && !loadingMultas && !error && multas.length === 0 && (
                <p>No hay multas para los filtros seleccionados.</p>
            )}

            {!loadingFiltros && !loadingMultas && !error && multas.map((multa) => (
                <TarjetaMulta
                    key={multa.id}
                    multa={multa}
                    mostrarJugador={true}
                />
            ))}
            {modalAbierto && (<Modal
                abierto={modalAbierto}
                onCerrar={() => setModalAbierto(false)}
                titulo="Registrar nueva multa"
            >
                <FormularioMulta
                    jugadores={jugadores}
                    temporadas={temporadas}
                    onCancelar={() => setModalAbierto(false)}
                />
            </Modal>
            )}
        </main>

    )
}

export default Multas;