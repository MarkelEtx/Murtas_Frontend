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