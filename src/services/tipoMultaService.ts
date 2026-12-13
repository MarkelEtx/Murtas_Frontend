import type { TipoMulta } from "../types/tipoMulta";

const API_URL = import.meta.env.VITE_API_URL;

// GET: Listar tipos de multas
export const getTiposMultas = async (
    signal?: AbortSignal
): Promise<TipoMulta[]> => {
    const response = await fetch(`${API_URL}/tiposMultas`, {
        method: "GET",
        credentials: "include",
        signal
    });

    if (!response.ok) {
        throw new Error("Error al obtener los tipos de multas");
    }

    const result = await response.json();

    return result.data;
};

// PATCH: Cambiar estado de un tipo de multa
export const cambiarEstadoTipoMulta = async (
    id: number
): Promise<TipoMulta> => {
    const response = await fetch(`${API_URL}/tiposMultas/${id}/estado`, {
        method: "PATCH",
        credentials: "include"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.mensaje || "Error al cambiar el estado del tipo de multa");
    }

    return result.data;
};

// CREAR TIPO DE MULTA
export const crearTipoMulta = async (datos: {
    nombre: string;
    descripcion: string;
    importeBase: number;
}): Promise<TipoMulta> => {

    const response = await fetch(`${API_URL}/tiposMultas/crear`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(datos)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.mensaje || "Error al crear el tipo de multa"
        );
    }

    return result.data;
};


export const actualizarTipoMulta = async (
    id: number,
    datos: {
        nombre: string;
        descripcion: string;
        importeBase: number;
    }
): Promise<TipoMulta> => {
    const response = await fetch(`${API_URL}/tiposMultas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(datos)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.mensaje || "Error al modificar el tipo de multa"
        );
    }

    return result.data;
};