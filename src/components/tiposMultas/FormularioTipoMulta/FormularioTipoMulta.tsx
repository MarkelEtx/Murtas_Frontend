import { useState } from "react";
import { crearTipoMulta } from "../../../services/tipoMultaService";
import type { TipoMulta } from "../../../types/tipoMulta";
import styles from "./FormularioTipoMulta.module.css";

interface FormularioTipoMultaProps {
    onCancelar: () => void;
    onCreado: (tipoMulta: TipoMulta) => void;
}

interface ErroresFormulario {
    nombre?: string;
    importeBase?: string;
}

function FormularioTipoMulta({ onCancelar, onCreado }: FormularioTipoMultaProps) {

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [importeBase, setImporteBase] = useState("");

    const [errores, setErrores] = useState<ErroresFormulario>({});
    const [creando, setCreando] = useState(false);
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
        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        try {
            setCreando(true);
            setErrorGeneral("");

           const nuevoTipoMulta = await crearTipoMulta({
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                importeBase: Number(importeBase)
            });
            onCreado(nuevoTipoMulta);
            onCancelar();

        } catch (error) {
            setErrorGeneral(
                error instanceof Error
                    ? error.message
                    : "Error al crear el tipo de multa"
            );
        } finally {
            setCreando(false);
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
                    onClick={onCancelar} disabled={creando}>
                    Cancelar
                </button>

                <button type="submit" className={styles.botonCrear} disabled={creando}>
                    {creando ? "Creando..." : "Crear tipo de multa"}
                </button>
            </div>

        </form>
    );
}

export default FormularioTipoMulta;