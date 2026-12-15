import { useEffect, useState } from "react";
import type { TipoMulta } from "../../types/tipoMulta";
import { getTiposMultas, cambiarEstadoTipoMulta } from "../../services/tipoMultaService";
import styles from "./TiposMultas.module.css";
import TipoMultaCard from "../../components/tiposMultas/TipoMultaCard/TipoMultaCard";
import BarraFiltros from "../../components/comunes/barraFiltros/BarraFiltros";
import Modal from "../../components/comunes/modal/Modal";
import FormularioTipoMulta from "../../components/tiposMultas/FormularioTipoMulta/FormularioTipoMulta";


type FiltroEstado = "activos" | "todos" | "inactivos";

function TiposMultas() {
    const [tiposMultas, setTiposMultas] = useState<TipoMulta[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cambiandoEstado, setCambiandoEstado] = useState<number | null>(null);//para evitar mas pulsaciones de la necesarias
    const [modalAbierto, setModalAbierto] = useState(false);
    const [busqueda, setBusqueda] = useState("");
    const [tipoMultaEditar, setTipoMultaEditar] = useState<TipoMulta | null>(null);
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

    //ACTUALIZAR ESTADO
    const handleCambiarEstado = async (id: number) => {
        if (cambiandoEstado !== null) return;

        try {
            setCambiandoEstado(id);

            const tipoMultaActualizado = await cambiarEstadoTipoMulta(id);

            // ACTUALIZAR ÚNICAMENTE EL TIPO DE MULTA MODIFICADO
            setTiposMultas((tiposActuales) =>
                tiposActuales.map((tipoMulta) =>
                    tipoMulta.id === id
                        ? tipoMultaActualizado
                        : tipoMulta
                )
            );

        } catch (error) {
            console.error("Error al cambiar el estado:", error);
            setError("No se pudo cambiar el estado del tipo de multa");
        } finally {
            setCambiandoEstado(null);
        }
    };

    // ACTUALIZAR LISTA AL CREAR UN TIPO DE MULTA
    const handleTipoMultaCreado = (nuevoTipoMulta: TipoMulta) => {
        setTiposMultas((prev) => [...prev, nuevoTipoMulta]);
    };

    // ABRIR FORMULARIO PARA EDITAR
    const handleEditar = (tipoMulta: TipoMulta) => {
        setTipoMultaEditar(tipoMulta);
        setModalAbierto(true);
    };

    // CERRAR MODAL Y LIMPIAR EL TIPO SELECCIONADO
    const handleCerrarModal = () => {
        setModalAbierto(false);
        setTipoMultaEditar(null);
    };

    // ACTUALIZAR LISTA AL EDITAR UN TIPO DE MULTA
    const handleTipoMultaEditado = (tipoMultaActualizado: TipoMulta) => {
        setTiposMultas((tiposActuales) =>
            tiposActuales.map((tipoMulta) =>
                tipoMulta.id === tipoMultaActualizado.id
                    ? tipoMultaActualizado
                    : tipoMulta
            )
        );
    };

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
            <button
                type="button"
                className={styles.botonCrear}
                onClick={() => {
                    setTipoMultaEditar(null);
                    setModalAbierto(true);
                }}>
                Crear tipo de multa
            </button>
            <Modal
                abierto={modalAbierto}
                onCerrar={handleCerrarModal}
                titulo={tipoMultaEditar ? "Editar tipo de multa" : "Crear tipo de multa"}
            >

                {/* el contenido es la prop children*/}
                {modalAbierto &&
                    <FormularioTipoMulta
                        tipoMulta={tipoMultaEditar ?? undefined}
                        onCancelar={handleCerrarModal}
                        onCreado={handleTipoMultaCreado}
                        onEditado={handleTipoMultaEditado} />
                }

            </Modal>
            {tiposMultasFiltrados.length === 0 ? (
                <p>No se encontraron tipos de multas.</p>
            ) : (
                <div className={styles.listaTiposMultas}>
                    {tiposMultasFiltrados.map((tipoMulta) => (
                        <TipoMultaCard
                            key={tipoMulta.id}
                            tipoMulta={tipoMulta}
                            onCambiarEstado={handleCambiarEstado}
                            cambiandoEstado={cambiandoEstado === tipoMulta.id}
                            onEditar={handleEditar}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TiposMultas;