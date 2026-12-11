import { useEffect, useState } from "react";
import type { TipoMulta } from "../../types/tipoMulta";
import { getTiposMultas } from "../../services/tipoMultaService";
import styles from "./TiposMultas.module.css";

function TiposMultas() {
    const [tiposMultas, setTiposMultas] = useState<TipoMulta[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const cargarTiposMultas = async () => {
            try {
                const data = await getTiposMultas(controller.signal);
                setTiposMultas(data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") return;

                setError("No se pudieron cargar los tipos de multas");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarTiposMultas();

        return () => controller.abort();
    }, []);

    if (loading) return <p>Cargando tipos de multas...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className={styles.contenedor}>
            <h1>Tipos de multas</h1>

            {tiposMultas.length === 0 ? (
                <p>No hay tipos de multas registrados.</p>
            ) : (
                <div>
                    {tiposMultas.map((tipo) => (
                        <div key={tipo.id}>
                            <h3>{tipo.nombre}</h3>
                            <p>{tipo.descripcion}</p>
                            <p>{Number(tipo.importeBase).toFixed(2)} €</p>
                            <p>{tipo.activa ? "Activa" : "Inactiva"}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TiposMultas;