import { useEffect, useState } from "react";
import type { TipoMulta } from "../../types/tipoMulta";
import { getTiposMultas } from "../../services/tipoMultaService";
import styles from "./TiposMultas.module.css";
import TipoMultaCard from "../../components/tiposMultas/TipoMultaCard";
import BarraFiltros from "../../components/comunes/barraFiltros/BarraFiltros";

type FiltroEstado = "activos" | "todos" | "inactivos";

function TiposMultas() {
    const [tiposMultas, setTiposMultas] = useState<TipoMulta[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [filtroEstado, setFiltroEstado] = useState<FiltroEstado>("activos");
    const totalActivos = tiposMultas.filter(tipoMulta => tipoMulta.activa === true).length;
    const totalInactivos = tiposMultas.filter(tipoMulta => tipoMulta.activa === false).length;
    const totalTipoMultas = tiposMultas.length;

    const tiposMultasFiltrados = tiposMultas.filter((tipoMulta) => {
        const coincideNombre = tipoMulta.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideEstado =
            filtroEstado === "todos" ||
            (filtroEstado === "activos" && tipoMulta.activa === true) ||
            (filtroEstado === "inactivos" && tipoMulta.activa === false);

        return coincideNombre && coincideEstado;
    });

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
            <BarraFiltros
                busqueda={busqueda}
                onBusquedaChange={setBusqueda}
                filtroSeleccionado={filtroEstado}
                onFiltroChange={(valor) => setFiltroEstado(valor as FiltroEstado)}
                opciones={[
                    { valor: "activos", etiqueta: "Activos", cantidad: totalActivos, color: "#16a34a" },
                    { valor: "inactivos", etiqueta: "Inactivos", cantidad: totalInactivos, color: "#dc2626" },
                    { valor: "todos", etiqueta: "Todos", cantidad: totalTipoMultas, color: "#004fb9" }
                ]}
            />
            {tiposMultasFiltrados.length === 0 ? (
                <p>No se encontraron tipos de multas.</p>
            ) : (
                <div className={styles.listaTiposMultas}>
                    {tiposMultasFiltrados.map((tipoMulta) => (
                        <TipoMultaCard
                            key={tipoMulta.id}
                            tipoMulta={tipoMulta}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TiposMultas;