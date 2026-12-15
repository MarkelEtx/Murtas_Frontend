import type { TipoMulta } from "../../../types/tipoMulta";
import styles from "./TipoMultaCard.module.css";

interface TipoMultaCardProps {
    tipoMulta: TipoMulta;
    onCambiarEstado: (id: number) => void;
    cambiandoEstado: boolean;
    onEditar: (TipoMulta: TipoMulta) => void
}

function TipoMultaCard({ tipoMulta, onCambiarEstado, cambiandoEstado, onEditar }: TipoMultaCardProps) {
    return (
        <article className={styles.card}>
            <div className={styles.contenido}>
                <div className={styles.cabecera}>
                    <h3>{tipoMulta.nombre}</h3>

                    <span
                        className={`${styles.estado} ${tipoMulta.activa ? styles.activo : styles.inactivo
                            }`}
                    >
                        {tipoMulta.activa ? "Activa" : "Inactiva"}
                    </span>
                </div>

                <p className={styles.descripcion}>
                    {tipoMulta.descripcion || "Sin descripción"}
                </p>
                <div className={styles.importe}>
                    <span>Importe base</span>
                    <strong>
                        {Number(tipoMulta.importeBase).toFixed(2)} €
                    </strong>
                </div>
                <div className={styles.botones}>
                    <button
                        type="button"
                        className=
                        {
                            `${styles.botonEstado} ${tipoMulta.activa ? styles.botonDesactivar : styles.botonActivar}`
                        }
                        onClick={() => onCambiarEstado(tipoMulta.id)}
                        disabled={cambiandoEstado}>
                        {cambiandoEstado ? "Actualizando..." :
                            tipoMulta.activa ? "Desactivar" : "Activar"}
                    </button>
                    <button type="button" className={styles.botonEditar}
                        onClick={() => onEditar(tipoMulta)}
                    >
                        Editar
                    </button>
                </div>
            </div>

        </article>
    );
}

export default TipoMultaCard;