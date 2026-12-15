import { useEffect, useState } from "react";
import type { Jugador } from "../../../types/jugador";
import type { Temporada } from "../../../types/temporada.types";
import type { TipoMulta } from "../../../types/tipoMulta";
import { getTiposMultas } from "../../../services/tipoMultaService";
import { crearMulta } from "../../../services/multaService";
import styles from "./FormularioMulta.module.css";

interface FormularioMultaProps {
    jugadores: Jugador[];
    temporadas: Temporada[];
    onCancelar: () => void;
}

function FormularioMulta({
    jugadores,
    temporadas,
    onCancelar
}: FormularioMultaProps) {

    const [tiposMultas, setTiposMultas] = useState<TipoMulta[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [idJugador, setIdJugador] = useState("");
    const [idTipoMulta, setIdTipoMulta] = useState("");
    const [idTemporada, setIdTemporada] = useState("");
    const [fechaMulta, setFechaMulta] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [importe, setImporte] = useState("");
    const [observacion, setObservacion] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const cargarTiposMultas = async () => {
            try {
                setLoading(true);
                const resultado = await getTiposMultas(controller.signal);
                setTiposMultas(resultado);
            } catch (error) {
                if (error instanceof Error && error.name === "AbortError") return;

                setError(
                    error instanceof Error
                        ? error.message
                        : "Error al cargar los tipos de multa"
                );
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarTiposMultas();

        return () => controller.abort();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setError("");

            await crearMulta({
                idJugador: Number(idJugador),
                idTipoMulta: Number(idTipoMulta),
                idTemporada: Number(idTemporada),
                fechaMulta,
                importe: Number(importe),
                observacion
            });

            onCancelar();

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Error al crear la multa"
            );
        }
    };

    return (
        <div>
            <form className={styles.formulario} onSubmit={handleSubmit}>

                {/* JUGADOR */}
                <div className={styles.campo}>
                    <label htmlFor="jugador">Jugador</label>
                    <select
                        id="jugador"
                        value={idJugador}
                        onChange={(e) => setIdJugador(e.target.value)}
                        required
                    >
                        <option value="">Selecciona un jugador</option>

                        {jugadores.map((jugador) => (
                            <option key={jugador.id} value={jugador.id}>
                                {jugador.nombre}
                            </option>
                        ))}
                    </select>
                </div>

                {/* TIPO DE MULTA */}
                <div className={styles.campo}>
                    <label htmlFor="tipoMulta">Tipo de multa</label>
                    <select
                        id="tipoMulta"
                        value={idTipoMulta}
                        onChange={(e) => {
                            const id = e.target.value;
                            setIdTipoMulta(id);

                            const tipoSeleccionado = tiposMultas.find(
                                (tipo) => tipo.id === Number(id)
                            );

                            setImporte(
                                tipoSeleccionado
                                    ? String(tipoSeleccionado.importeBase)
                                    : ""
                            );
                        }}
                        required
                        disabled={loading}
                    >
                        <option value="">Selecciona un tipo de multa</option>

                        {tiposMultas
                            .filter((tipo) => tipo.activa)
                            .map((tipo) => (
                                <option key={tipo.id} value={tipo.id}>
                                    {tipo.nombre}
                                </option>
                            ))}
                    </select>

                    {loading && <small>Cargando tipos de multa...</small>}
                </div>

                {/* TEMPORADA */}
                <div className={styles.campo}>
                    <label htmlFor="temporada">Temporada</label>
                    <select
                        id="temporada"
                        value={idTemporada}
                        onChange={(e) => setIdTemporada(e.target.value)}
                        required
                    >
                        <option value="">Selecciona una temporada</option>

                        {temporadas
                            .filter((temporada) => temporada.activa)
                            .map((temporada) => (
                                <option key={temporada.id} value={temporada.id}>
                                    {temporada.nombre}
                                </option>
                            ))}
                    </select>
                </div>
                {/* FECHA */}
                <div className={styles.campo}>
                    <label htmlFor="fechaMulta">Fecha de la multa</label>
                    <input
                        type="date"
                        id="fechaMulta"
                        value={fechaMulta}
                        onChange={(e) => setFechaMulta(e.target.value)}
                        required
                    />
                </div>

                {/* IMPORTE */}
                <div className={styles.campo}>
                    <label htmlFor="importe">Importe (€)</label>
                    <input
                        type="number"
                        id="importe"
                        min="0"
                        step="0.01"
                        value={importe}
                        onChange={(e) => setImporte(e.target.value)}
                        required
                    />
                </div>

                {/* OBSERVACIONES */}
                <div className={styles.campo}>
                    <label htmlFor="observacion">Observaciones</label>
                    <textarea
                        id="observacion"
                        value={observacion}
                        onChange={(e) => setObservacion(e.target.value)}
                        placeholder="Añade una observación (opcional)"
                        rows={3}
                    />
                </div>
                {error && <p className={styles.error}>{error}</p>}

                <div className={styles.botones}>
                    <button type="button" onClick={onCancelar}>
                        Cancelar
                    </button>

                    <button type="submit" disabled={loading}>
                        Crear multa
                    </button>
                </div>
            </form>
        </div>
    );
}

export default FormularioMulta;