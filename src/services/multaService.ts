import type { MisMultasResponse, Multa } from "../types/multa";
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

// PAGAR MULTA
export const pagarMulta = async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/multas/${id}/pagar`, {
        method: "PATCH",
        credentials: "include"
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.mensaje || "Error al registrar el pago");
    }
};

export const getMultasFiltradas = async (
    idTemporada?: number,
    idJugador?: number,
    signal?: AbortSignal
): Promise<Multa[]> => {
    const params = new URLSearchParams();

    if (idTemporada !== undefined) {
        params.append("idTemporada", String(idTemporada));
    }

    if (idJugador !== undefined) {
        params.append("idJugador", String(idJugador));
    }

    const response = await fetch(
        `${API_URL}/multas/filtrar?${params.toString()}`,
        {
            method: "GET",
            credentials: "include",
            signal
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Error al obtener las multas");
    }

    return result.data;
};

// CREAR MULTA
export const crearMulta = async (datos: {
    idJugador: number;
    idTipoMulta: number;
    idTemporada: number;
    fechaMulta: string;
    importe: number;
    observacion: string;
}): Promise<Multa> => {

    const response = await fetch(`${API_URL}/multas`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(datos)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.mensaje || "Error al crear la multa");
    }

    return result.data;
};