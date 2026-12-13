import type { MisMultasResponse } from "../types/multa";
const API_URL = import.meta.env.VITE_API_URL;

// OBTENER MIS MULTAS
export const getMisMultas = async (
    signal?: AbortSignal
): Promise<MisMultasResponse> => {

    const response = await fetch(`${API_URL}/multas/mis-multas`, {
        method: "GET",
        credentials: "include",
        signal
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.mensaje || "Error al obtener tus multas");
    }

    return result.data;
};