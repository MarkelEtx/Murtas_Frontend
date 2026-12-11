import type { Jugador } from "../types/jugador";
const API_URL = import.meta.env.VITE_API_URL;
// OBTENER JUGADORES DISPONIBLES
export const getJugadoresDisponibles = async (signal?: AbortSignal) => {
    const response = await fetch(`${API_URL}/jugadores/disponibles`, {
        method: "GET",
        credentials: "include",
        signal
    });

    if (!response.ok) {
        throw new Error("Error al obtener los jugadores disponibles");
    }

    const result = await response.json();

    return result.data;
};

// ASOCIAR JUGADOR A PERSONA
export const asociarJugador = async (idJugador: number): Promise<void> => {
    const response = await fetch(`${API_URL}/jugadores/asociar`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ idJugador }),
    });

    if (!response.ok) {
        throw new Error("Error al asociar el jugador");
    }
};




// LISTAR JUGADORES
export const getJugadores = async (signal?: AbortSignal): Promise<Jugador[]> => {
    const response = await fetch(`${API_URL}/jugadores`, {
        method: "GET",
        credentials: "include",
        signal
    });

    if (!response.ok) {
        throw new Error("Error al obtener los jugadores");
    }

    const result = await response.json();

    return result.data;
};