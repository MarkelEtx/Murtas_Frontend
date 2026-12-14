import type { Multa } from "../../../types/multa";
import styles from "./TarjetaMulta.module.css";

interface TarjetaMultaProps {
    multa: Multa;
    onPagar?: (idMulta: number) => void;
    pagando?: boolean;
}

function TarjetaMulta({ multa, onPagar, pagando = false }: TarjetaMultaProps) {

    return (
        <article className={styles.tarjeta}>

            <div className={styles.informacion}>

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
                    onClick={() => onPagar(multa.id)}
                    disabled={pagando}
                >
                    {pagando ? "Procesando..." : "Pagar"}
                </button>
            )}
            </div>

        </article>
    );
}

export default TarjetaMulta;