import type { DashboardResponse } from "../types/dashboard";

const API_URL = import.meta.env.VITE_API_URL;

// OBTENER DATOS DEL DASHBOARD
export const getDashboard = async (
    signal?: AbortSignal
): Promise<DashboardResponse> => {
    const response = await fetch(`${API_URL}/dashboard`, {
        method: "GET",
        credentials: "include",
        signal
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Error al obtener los datos del dashboard"
        );
    }

    return result.data;
};