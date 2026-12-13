import styles from "./JugadorCard.module.css";

interface JugadorCardProps {
    nombre: string;
    dorsal: number;
    posicion: string;
    capitan: boolean;
    activo: boolean | null;
    seleccionado?: boolean;
    onClick?: () => void;
}

function JugadorCard({
    nombre,
    dorsal,
    posicion,
    capitan,
    activo,
    seleccionado = false,
    onClick
}: JugadorCardProps) {

    const estado =
        activo === null
            ? { texto: "Sin confirmar", clase: styles.pendiente }
            : activo
                ? { texto: "Activo", clase: styles.activo }
                : { texto: "Inactivo", clase: styles.inactivo };

    return (
        <article className={`${styles.tarjeta} ${capitan ? styles.esCapitan : ""} ${seleccionado ? styles.seleccionada : ""}`}
            onClick={onClick}>

            <div className={styles.cabecera}>
                <span className={styles.dorsal}>{dorsal}</span>

                {capitan && (
                    <span className={styles.capitan}>
                        <span className={styles.letraC} aria-hidden="true">C</span>
                        Capitán
                    </span>
                )}
            </div>

            <div className={styles.informacion}>
                <h3 className={styles.nombre}>{nombre}</h3>
                <p className={styles.posicion}>{posicion}</p>

                <div className={styles.pie}>
                    <span className={`${styles.estado} ${estado.clase}`}>
                        {estado.texto}
                    </span>
                </div>
            </div>

        </article>
    );
}

export default JugadorCard;