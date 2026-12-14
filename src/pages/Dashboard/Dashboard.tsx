import { useEffect, useState } from "react";
import { getDashboard } from "../../services/dashboardService";
import type { DashboardResponse } from "../../types/dashboard";
import styles from "./Dashboard.module.css";

function Dashboard() {
    const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [tabActiva, setTabActiva] = useState<"deuda" | "multas">("deuda");

    useEffect(() => {
        const controller = new AbortController();

        const cargarDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const datos = await getDashboard(controller.signal);
                console.log(datos);

                setDashboard(datos);

            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") {
                    return;
                }

                setError(
                    error instanceof Error
                        ? error.message
                        : "Error al cargar el dashboard"
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarDashboard();

        return () => controller.abort();
    }, []);

    if (loading) {
        return <main className={styles.container}>Cargando dashboard...</main>;
    }

    if (error) {
        return <main className={styles.container}>{error}</main>;
    }

    if (!dashboard) return null;

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1>Dashboard</h1>
                <p>Resumen general de la actividad del equipo.</p>
            </header>

            <section className={styles.resumen}>
                <article className={styles.card}>
                    <span>Deuda pendiente</span>
                    <strong>{dashboard.dashboard.deudaPendiente.toFixed(2)} €</strong>
                </article>

                <article className={styles.card}>
                    <span>Total recaudado</span>
                    <strong>{dashboard.dashboard.totalRecaudado.toFixed(2)} €</strong>
                </article>

                <article className={styles.card}>
                    <span>Importe total</span>
                    <strong>{dashboard.dashboard.importeTotal.toFixed(2)} €</strong>
                </article>

                <article className={styles.card}>
                    <span>Jugadores sancionados</span>
                    <strong>{dashboard.dashboard.jugadoresSancionados}</strong>
                </article>
            </section>

            <section className={styles.estadisticas}>
                <h2>Estado de las multas</h2>

                <div className={styles.resumenEstadisticas}>
                    <div>
                        <span>Multas pagadas</span>
                    </div>
                    <div>
                        <span>Multas pendientes</span>
                    </div>
                </div>

                <div className={styles.barraEstadisticas}>
                    <div
                        className={styles.barraPagadas}
                        style={{
                            width: `${dashboard.dashboard.estadisticasMultas.porcentajePagadas}%`
                        }}
                    />
                    <div
                        className={styles.barraPendientes}
                        style={{
                            width: `${dashboard.dashboard.estadisticasMultas.porcentajePendientes}%`
                        }}
                    />
                </div>

                <div className={styles.resumenEstadisticas}>
                    <div>
                        <strong>{dashboard.dashboard.estadisticasMultas.multasPagadas}</strong>
                        <small>{dashboard.dashboard.estadisticasMultas.porcentajePagadas}%</small>
                    </div>

                    <div>
                        <strong>{dashboard.dashboard.estadisticasMultas.multasPendientes}</strong>
                        <small>{dashboard.dashboard.estadisticasMultas.porcentajePendientes}%</small>
                    </div>
                </div>

                <p className={styles.totalEstadisticas}>
                    Total: {dashboard.dashboard.estadisticasMultas.totalMultas} multas
                </p>
            </section>

            <section className={styles.ranking}>
                <h2>Rankings de jugadores</h2>

                <div className={styles.tabs}>
                    <button
                        className={tabActiva === "deuda" ? styles.tabActivo : styles.tab}
                        onClick={() => setTabActiva("deuda")}
                    >
                        Mayor deuda
                    </button>

                    <button
                        className={tabActiva === "multas" ? styles.tabActivo : styles.tab}
                        onClick={() => setTabActiva("multas")}
                    >
                        Más multas
                    </button>
                </div>

                {tabActiva === "deuda" ? (
                    <div className={styles.contenidoTab}>
                        {dashboard.rankingDeuda.length === 0 ? (
                            <p>No hay jugadores con deuda pendiente.</p>
                        ) : (
                            dashboard.rankingDeuda.map((jugador, index) => (
                                <article key={jugador.idJugador} className={styles.jugador}>
                                    <span className={styles.posicion}>{index + 1}</span>

                                    <div className={styles.infoJugador}>
                                        <strong>{jugador.nombre}</strong>
                                        {jugador.apodo && <span>"{jugador.apodo}"</span>}
                                    </div>

                                    <div className={styles.infoDeuda}>
                                        <strong>{jugador.deudaPendiente.toFixed(2)} €</strong>
                                        <span>{jugador.totalMultas} multas</span>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                ) : (
                    <div className={styles.contenidoTab}>
                        {dashboard.rankingMultas.length === 0 ? (
                            <p>No hay multas registradas.</p>
                        ) : (
                            dashboard.rankingMultas.map((jugador, index) => (
                                <article key={jugador.idJugador} className={styles.jugador}>
                                    <span className={styles.posicion}>{index + 1}</span>

                                    <div className={styles.infoJugador}>
                                        <strong>{jugador.nombre}</strong>
                                        {jugador.apodo && <span>"{jugador.apodo}"</span>}
                                    </div>

                                    <div className={styles.infoDeuda}>
                                        <strong>{jugador.totalMultas} multas</strong>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                )}
            </section>


        </main>
    );
}

export default Dashboard;