import type { Temporada } from "../types/temporada.types";

const API_URL = import.meta.env.VITE_API_URL;

// LISTAR TEMPORADAS
export const getTemporadas = async (signal?: AbortSignal): Promise<Temporada[]> => {
    const response = await fetch(`${API_URL}/temporadas`, {
        method: "GET",
        credentials: "include",
        signal
    });

    if (!response.ok) {
        throw new Error("Error al obtener las temporadas");
    }

    const result = await response.json();

    return result.data;
};