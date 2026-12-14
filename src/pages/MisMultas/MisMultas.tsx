
import { useEffect, useState } from "react";
import type { Multa, ResumenMisMultas } from "../../types/multa";
import { getMisMultas, pagarMulta } from "../../services/multaService";
import TarjetaMulta from "../../components/multas/TarjetaMulta/TarjetaMulta";
import styles from "./MisMultas.module.css";
import {
    Wallet,
    CircleCheck,
    Clock3,
    ReceiptText
} from "lucide-react";

function MisMultas() {

    const [multas, setMultas] = useState<Multa[]>([]);
    const [resumen, setResumen] = useState<ResumenMisMultas | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [pagando, setPagando] = useState<number | null>(null);
    const [errorPago, setErrorPago] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        const cargarMisMultas = async () => {
            try {
                setLoading(true);
                setError("");

                const resultado = await getMisMultas(controller.signal);

                setMultas(resultado.multas);
                setResumen(resultado.resumen);

            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") {
                    return;
                }

                setError(
                    error instanceof Error ? error.message : "Error al obtener tus multas"
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarMisMultas();

        return () => {
            controller.abort();
        };

    }, []);

    // PAGAR MULTA
    const handlePagar = async (idMulta: number) => {
        try {
            setPagando(idMulta);
            setErrorPago("");

            await pagarMulta(idMulta);

            // ACTUALIZAR EL ESTADO DE LA MULTA
            setMultas((multasActuales) =>
                multasActuales.map((multa) =>
                    multa.id === idMulta
                        ? { ...multa, pagada: true }
                        : multa
                )
            );

            // ACTUALIZAR EL RESUMEN
            setResumen((resumenActual) => {
                if (!resumenActual) return resumenActual;

                const multaPagada = multas.find((multa) => multa.id === idMulta);

                if (!multaPagada) return resumenActual;

                const importe = Number(multaPagada.importe);

                return {
                    ...resumenActual,
                    multasPendientes: resumenActual.multasPendientes - 1,
                    multasPagadas: resumenActual.multasPagadas + 1,
                    deudaPendiente: Number((resumenActual.deudaPendiente - importe).toFixed(2)),
                    totalPagado: Number((resumenActual.totalPagado + importe).toFixed(2))
                };
            });

        } catch (error) {
            setErrorPago(
                error instanceof Error ? error.message : "Error al registrar el pago"
            );
        } finally {
            setPagando(null);
        }
    };
    
    if (loading) {
        return <p>Cargando tus multas...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className={styles.contenedor}>
            <h1>Mis multas</h1>

            {/* RESUMEN DE MULTAS */}
            {resumen && (
                <div className={styles.resumen}>

                    <div className={`${styles.tarjeta} ${styles.deuda}`}>
                        <div className={styles.tarjetaSuperior}>
                            <span className={styles.icono}>
                                <Wallet size={22} />
                            </span>
                        </div>
                        <p className={styles.numero}>
                            {Number(resumen.deudaPendiente).toFixed(2)} €
                        </p>
                        <span className={styles.titulo}>Deuda pendiente</span>
                    </div>

                    <div className={`${styles.tarjeta} ${styles.pagado}`}>
                        <div className={styles.tarjetaSuperior}>
                            <span className={styles.icono}>
                                <CircleCheck size={22} />
                            </span>
                        </div>
                        <p className={styles.numero}>
                            {Number(resumen.totalPagado).toFixed(2)} €
                        </p>
                        <span className={styles.titulo}>Total pagado</span>
                    </div>

                    <div className={`${styles.tarjeta} ${styles.pendientes}`}>
                        <div className={styles.tarjetaSuperior}>
                            <span className={styles.icono}>
                                <Clock3 size={22} />
                            </span>
                        </div>
                        <p className={styles.numero}>{resumen.multasPendientes}</p>
                        <span className={styles.titulo}>Multas pendientes</span>
                    </div>

                    <div className={`${styles.tarjeta} ${styles.pagadas}`}>
                        <div className={styles.tarjetaSuperior}>
                            <span className={styles.icono}>
                                <ReceiptText size={22} />
                            </span>
                        </div>
                        <p className={styles.numero}>{resumen.multasPagadas}</p>
                        <span className={styles.titulo}>Multas pagadas</span>
                    </div>

                </div>
            )}
            <section className={styles.seccionMultas}>
                <h2>Multas pendientes</h2>
                {errorPago && (
                    <p className={styles.error}>{errorPago}</p>
                )}
                <div className={styles.listaMultas}>
                    {multas
                        .filter((multa) => multa.activa && !multa.pagada)
                        .map((multa) => (
                            <TarjetaMulta
                                key={multa.id}
                                multa={multa}
                                onPagar={handlePagar}
                                pagando = {pagando === multa.id}
                            />
                        ))}
                </div>
            </section>

            <section className={styles.seccionMultas}>
                <h2>Multas pagadas</h2>

                <div className={styles.listaMultas}>
                    {multas
                        .filter((multa) => multa.activa && multa.pagada)
                        .map((multa) => (
                            <TarjetaMulta
                                key={multa.id}
                                multa={multa}
                            />
                        ))}
                </div>
            </section>
        </div>
    );
}

export default MisMultas;