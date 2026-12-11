import type { Historial } from "../types/historial";

const API_URL = import.meta.env.VITE_API_URL;

// GET: Listar historial
export const getHistorial = async (
    signal?: AbortSignal
): Promise<Historial[]> => {
    const response = await fetch(`${API_URL}/historial`, {
        method: "GET",
        credentials: "include",
        signal
    });

    if (!response.ok) {
        throw new Error("Error al obtener el historial");
    }

    const result = await response.json();

    return result.data;
};