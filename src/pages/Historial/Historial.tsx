import { useEffect, useState } from "react";
import type { Historial } from "../../types/historial";
import { getHistorial } from "../../services/historialService";

function HistorialPage() {
    const [historial, setHistorial] = useState<Historial[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        const cargarHistorial = async () => {
            try {
                const data = await getHistorial(controller.signal);
                setHistorial(data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") return;

                setError("No se pudo cargar el historial");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        cargarHistorial();

        return () => controller.abort();
    }, []);

    if (loading) return <p>Cargando historial...</p>;

    if (error) return <p>{error}</p>;

    if (historial.length === 0) {
        return <p>No hay registros en el historial.</p>;
    }

    return (
        <div>
            <h1>Historial de actividad</h1>

            <p>Registros encontrados: {historial.length}</p>
        </div>
    );
}

export default HistorialPage;