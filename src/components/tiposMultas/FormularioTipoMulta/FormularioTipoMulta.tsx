import { useState } from "react";
import { crearTipoMulta, actualizarTipoMulta } from "../../../services/tipoMultaService";
import type { TipoMulta } from "../../../types/tipoMulta";
import styles from "./FormularioTipoMulta.module.css";

interface FormularioTipoMultaProps {
    tipoMulta?: TipoMulta;
    onCancelar: () => void;
    onCreado?: (tipoMulta: TipoMulta) => void;
    onEditado?: (tipoMulta: TipoMulta) => void;
}

interface ErroresFormulario {
    nombre?: string;
    importeBase?: string;
}

function FormularioTipoMulta({ tipoMulta, onCancelar, onCreado, onEditado }: FormularioTipoMultaProps) {

    const [nombre, setNombre] = useState(tipoMulta?.nombre ?? "");
    const [descripcion, setDescripcion] = useState(tipoMulta?.descripcion ?? "");
    const [importeBase, setImporteBase] = useState(tipoMulta ? String(tipoMulta.importeBase) : "");

    const [errores, setErrores] = useState<ErroresFormulario>({});
    const [guardando, setGuardando] = useState(false);
    const [errorGeneral, setErrorGeneral] = useState("");


    const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();

        const nuevosErrores: ErroresFormulario = {};

        // Validar nombre
        if (!nombre.trim()) {
            nuevosErrores.nombre = "El nombre de la multa es obligatorio";
        }

        // Validar importe
        if (!importeBase.trim()) {
            nuevosErrores.importeBase = "El importe es obligatorio";
        } else if (!Number.isFinite(Number(importeBase))) {
            nuevosErrores.importeBase = "Introduce un importe válido";
        } else if (Number(importeBase) < 0) {
            nuevosErrores.importeBase = "El importe no puede ser negativo";
        }

        setErrores(nuevosErrores);

        // Si hay errores, no continuamos
        if (Object.keys(nuevosErrores).length > 0) return;

        try {
            setGuardando(true);
            setErrorGeneral("");

            const datos = {
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                importeBase: Number(importeBase)
            };

            if (tipoMulta) {
                //modificar Tipo Multa
                const tipoMultaActualizado = await actualizarTipoMulta(
                    tipoMulta.id,
                    datos
                );
                if (onEditado) { onEditado(tipoMultaActualizado); }

            } else {
                // CREAR TIPO DE MULTA
                const nuevoTipoMulta = await crearTipoMulta(datos);
                if (onCreado) { onCreado(nuevoTipoMulta); }
            }
            onCancelar();

        } catch (error) {
            setErrorGeneral(
                error instanceof Error
                    ? error.message
                    : "Error al guardar el tipo de multa"
            );
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form className={styles.formulario} onSubmit={handleSubmit}>

            <div className={styles.campo}>
                <label htmlFor="nombre">Nombre de la multa<span>*</span></label>

                <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    placeholder="Ej. Falta a entrenamiento"
                    value={nombre}
                    onChange={(e) => {
                        setNombre(e.target.value);
                        setErrores((prev) => ({ ...prev, nombre: undefined }));
                    }}
                    className={errores.nombre ? styles.inputError : ""}
                />
                {errores.nombre && (
                    <p className={styles.error}>
                        {errores.nombre}
                    </p>
                )}
            </div>

            <div className={styles.campo}>
                <label htmlFor="descripcion">Descripción</label>

                <textarea
                    id="descripcion"
                    name="descripcion"
                    placeholder="Describe el motivo de la multa..."
                    rows={3}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="importeBase">Importe (€) <span>*</span></label>

                <input
                    type="number"
                    id="importeBase"
                    name="importeBase"
                    placeholder="Ej. 5.00"
                    min="0"
                    step="0.01"
                    value={importeBase}
                    onChange={(e) => {
                        setImporteBase(e.target.value);
                        setErrores((prev) => ({ ...prev, importeBase: undefined }));
                    }}
                    className={errores.importeBase ? styles.inputError : ""}
                />
                {errores.importeBase && (
                    <p className={styles.error}>
                        {errores.importeBase}
                    </p>
                )}
            </div>
            {errorGeneral && (
                <p className={styles.error}>
                    {errorGeneral}
                </p>
            )}

            <div className={styles.botones}>
                <button type="button" className={styles.botonCancelar}
                    onClick={onCancelar} disabled={guardando}>
                    Cancelar
                </button>

                <button type="submit" className={styles.botonCrear} disabled={guardando}>
                    {guardando ? "Guardando..." : tipoMulta ? "Guardar cambios" : "Crear tipo de multa"}
                </button>
            </div>

        </form>
    );
}

export default FormularioTipoMulta;