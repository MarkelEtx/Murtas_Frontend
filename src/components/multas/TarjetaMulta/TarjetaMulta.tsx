import type { Multa } from "../../../types/multa";
import { useState } from "react";
import { Info } from "lucide-react";
import styles from "./TarjetaMulta.module.css";

interface TarjetaMultaProps {
    multa: Multa;
    onPagar?: (idMulta: number) => void;
    pagando?: boolean;
    mostrarJugador?: boolean;
}

function TarjetaMulta({ multa, onPagar, pagando = false, mostrarJugador = false }: TarjetaMultaProps) {
    const [mostrarObservaciones, setMostrarObservaciones] = useState(false);
    return (
        <article
            className={`${styles.tarjeta} ${multa.observaciones ? styles.conObservaciones : ""}`}
            onClick={() => {
                if (multa.observaciones) {
                    setMostrarObservaciones(!mostrarObservaciones);
                }
            }}
        >
            <div className={styles.informacion}>

                {mostrarJugador && (
                    <div className={styles.campo}>
                        <small>Jugador</small>
                        <span className={styles.nombre}>
                            {multa.jugador.nombre}
                        </span>
                    </div>
                )}

                <div className={styles.campo}>
                    <small>Multa</small>
                    <span className={styles.nombre}>
                        {multa.tipoMulta.nombre}
                    </span>
                </div>

                <div className={styles.campo}>
                    <small>Fecha</small>
                    <span className={styles.fecha}>
                        {multa.fechaMulta
                            ? new Date(`${multa.fechaMulta}T00:00:00`).toLocaleDateString("es-ES")
                            : "Sin fecha"}
                    </span>
                </div>

                <div className={styles.campo}>
                    <small>Temporada</small>
                    <span className={styles.temporada}>
                        {multa.temporada.nombre}
                    </span>
                </div>

                <div className={styles.campo}>
                    <small>Importe</small>
                    <strong className={styles.importe}>
                        {Number(multa.importe).toFixed(2)} €
                    </strong>
                </div>

                <div className={styles.campo}>
                    <small>Estado</small>
                    <span className={
                        multa.pagada ? styles.pagada : styles.pendiente
                    }>
                        {multa.pagada ? "Pagada" : "Pendiente"}
                    </span>
                </div>

                {!multa.pagada && multa.activa && onPagar && (
                    <button
                        type="button"
                        className={styles.botonPagar}
                        onClick={(e) => {
                            e.stopPropagation();
                            onPagar(multa.id);
                        }}
                        disabled={pagando}
                    >
                        {pagando ? "Procesando..." : "Pagar"}
                    </button>
                )}

                {multa.observaciones ? (
                    <Info className={styles.iconoInfo} />
                ) : (
                    <div className={styles.espacioInfo} />
                )}

            </div>

            {mostrarObservaciones && multa.observaciones && (
                <div className={styles.observaciones}>
                    {multa.observaciones}
                </div>
            )}

        </article>
    );
}

export default TarjetaMulta;