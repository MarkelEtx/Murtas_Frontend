import { useState } from "react";
import { crearJugador } from "../../../services/jugadorService";
import type { Jugador } from "../../../types/jugador";
import { POSICIONES_RUGBY } from "../../../constants/posicionesRugby";
import styles from "./FormularioJugador.module.css";

interface FormularioJugadorProps {
    onCancelar: () => void;
    onCreado: (jugador: Jugador) => void;
}

function FormularioJugador({ onCancelar, onCreado }: FormularioJugadorProps) {
    const [nombre, setNombre] = useState("");
    const [apodo, setApodo] = useState("");
    const [posicion, setPosicion] = useState("");
    const [dorsal, setDorsal] = useState("");
    const [fechaAlta, setFechaAlta] = useState(
        new Date().toLocaleDateString("en-CA")
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const jugador = await crearJugador({
                nombre: nombre.trim(),
                apodo: apodo.trim() || null,
                posicion: Number(posicion),
                dorsal: Number(dorsal),
                fechaAlta: fechaAlta || null
            });

            onCreado(jugador);
            onCancelar();

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Error al crear el jugador"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className={styles.formulario} onSubmit={handleSubmit}>

            <div className={styles.introduccion}>
                <span>🏉</span>
                <p>
                    <strong>¡Nuevo fichaje!</strong>
                    <br />
                    Añade un jugador a la plantilla.
                </p>
            </div>

            <div className={styles.campo}>
                <label htmlFor="nombre">Nombre *</label>
                <input
                    id="nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre del jugador"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="apodo">Apodo</label>
                <input
                    id="apodo"
                    type="text"
                    value={apodo}
                    onChange={(e) => setApodo(e.target.value)}
                    placeholder="Apodo del jugador"
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="posicion">Posición *</label>
                <select
                    id="posicion"
                    value={posicion}
                    onChange={(e) => setPosicion(e.target.value)}
                    required
                >
                    <option value="">Selecciona una posición</option>
                    {Object.entries(POSICIONES_RUGBY).map(([id, nombre]) => (
                        <option key={id} value={id}>
                            {nombre}
                        </option>
                    ))}
                </select>
            </div>

            <div className={styles.campo}>
                <label htmlFor="dorsal">Dorsal *</label>
                <input
                    id="dorsal"
                    type="number"
                    min="1"
                    max="99"
                    value={dorsal}
                    onChange={(e) => setDorsal(e.target.value)}
                    placeholder="Número"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="fechaAlta">Fecha de alta</label>
                <input
                    id="fechaAlta"
                    type="date"
                    value={fechaAlta}
                    onChange={(e) => setFechaAlta(e.target.value)}
                />
            </div>

            {error && (
                <p className={styles.error}>{error}</p>
            )}

            <div className={styles.botones}>
                <button
                    type="button"
                    onClick={onCancelar}
                    disabled={loading}
                >
                    Cancelar
                </button>

                <button type="submit" disabled={loading}>
                    {loading ? "Creando..." : "Crear jugador"}
                </button>
            </div>

        </form>
    );
}

export default FormularioJugador;