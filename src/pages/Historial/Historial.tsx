import { useEffect, useState } from "react";
import type { Historial } from "../../types/historial";
import { getHistorial } from "../../services/historialService";
import { COLORES_HISTORIAL } from "../../constants/coloresHistorial";
import styles from "./Historial.module.css";

function HistorialPage() {
    const [historial, setHistorial] = useState<Historial[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [paginaActual, setPaginaActual] = useState(1);
    const registrosPorPagina = 10;
    const totalPaginas = Math.ceil(historial.length / registrosPorPagina);
    const indiceInicial = (paginaActual - 1) * registrosPorPagina;
    const indiceFinal = indiceInicial + registrosPorPagina;
    const historialPaginado = historial.slice(indiceInicial, indiceFinal);

    useEffect(() => {
        const controller = new AbortController();

        const cargarHistorial = async () => {
            try {
                const data = await getHistorial(controller.signal);
                setHistorial(data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") return;

                setError("No se pudo cargar el historial");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarHistorial();

        return () => controller.abort();
    }, []);

    if (loading) return <p>Cargando historial...</p>;

    if (error) return <p>{error}</p>;

    if (historial.length === 0) {
        return <p>No hay registros en el historial.</p>;
    }

    return (
        <div className={styles.contenedor}>
            <h1>Historial de actividad</h1>

            <p className={styles.totalRegistros}>
                Registros encontrados: {historial.length}
            </p>

            {historialPaginado.length === 0 ? (
                <p>No hay registros en el historial.</p>
            ) : (
                <div className={styles.tablaContenedor}>
                    <table className={styles.tabla}>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Acción</th>
                                <th>Usuario</th>
                                <th>Usuario afectado</th>
                                <th>Entidad</th>
                                <th>ID Entidad</th>
                                <th>Resumen</th>
                            </tr>
                        </thead>

                        <tbody>
                            {historialPaginado.map((registro) => (
                                <tr key={registro._id}>
                                    <td>
                                        {new Date(registro.created_at).toLocaleString("es-ES")}
                                    </td>

                                    <td>
                                        <span className={`${styles.accion} ${styles[COLORES_HISTORIAL[registro.accion] as keyof typeof styles] || styles.accionGris}`}>
                                            {registro.accion}
                                        </span>
                                    </td>

                                    <td>{registro.usuario}</td>
                                    <td>{registro.usuarioAfectado}</td>
                                    <td>{registro.entidad}</td>
                                    <td>{registro.idEntidad}</td>
                                    <td>{registro.resumen}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            )}
            <div className={styles.paginacion}>
                <span className={styles.infoPaginacion}>
                    Mostrando {indiceInicial + 1}-
                    {Math.min(indiceFinal, historial.length)} de {historial.length} registros
                </span>

                <div className={styles.controlesPaginacion}>
                    {/* BOTÓN ANTERIOR */}
                    <button
                        type="button"
                        className={styles.botonPagina}
                        disabled={paginaActual === 1}
                        onClick={() => setPaginaActual(paginaActual - 1)}
                    >
                        ‹
                    </button>

                    {/* NÚMEROS DE PÁGINA */}
                    {Array.from(
                        { length: totalPaginas },
                        (_, i) => i + 1
                    ).map((pagina) => (
                        <button
                            key={pagina}
                            type="button"
                            className={`${styles.botonPagina} ${paginaActual === pagina ? styles.paginaActiva : ""
                                }`}
                            onClick={() => setPaginaActual(pagina)}
                        >
                            {pagina}
                        </button>
                    ))}

                    {/* BOTÓN SIGUIENTE */}
                    <button
                        type="button"
                        className={styles.botonPagina}
                        disabled={paginaActual === totalPaginas}
                        onClick={() => setPaginaActual(paginaActual + 1)}
                    >
                        ›
                    </button>
                </div>
            </div>
        </div>
    );
}

export default HistorialPage;