import styles from "./BarraFiltros.module.css";

interface OpcionFiltro {
    valor: string;
    etiqueta: string;
    cantidad: number;
    color: string;
}

interface BarraFiltrosProps {
    busqueda: string;
    onBusquedaChange: (valor: string) => void;
    filtroSeleccionado: string;
    onFiltroChange: (valor: string) => void;
    opciones: OpcionFiltro[];
}

function BarraFiltros({
    busqueda,
    onBusquedaChange,
    filtroSeleccionado,
    onFiltroChange,
    opciones
}: BarraFiltrosProps) {
    return (
        <div className={styles.barraFiltros}>
            <input
                className={styles.busqueda}
                type="text"
                placeholder="Buscar..."
                value={busqueda}
                onChange={(e) => onBusquedaChange(e.target.value)}
            />

            <div className={styles.opciones}>
                {opciones.map((opcion) => {
                    const seleccionado = filtroSeleccionado === opcion.valor;
                    return (
                        <button
                            key={opcion.valor}
                            type="button"
                            className={styles.opcion}
                            style={{
                                color: seleccionado ? opcion.color : "#4b5563",
                                backgroundColor: seleccionado
                                    ? `${opcion.color}20`
                                    : "transparent"
                            }}

                            onClick={() => onFiltroChange(opcion.valor)}
                        >
                            {opcion.etiqueta} ({opcion.cantidad})
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default BarraFiltros;