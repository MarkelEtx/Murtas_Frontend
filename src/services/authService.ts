import type { LoginCredentials, LoginResponse, MeResponse } from "../types/auth.types";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (
    credentials: LoginCredentials
): Promise<LoginResponse> => {

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(credentials),
        });

        const data: LoginResponse = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        return data;

    } catch (error) {

        if (error instanceof Error) {
            throw error;
        }

        throw new Error("Error inesperado al iniciar sesión");
    }
};


export const getMe = async (signal?: AbortSignal): Promise<MeResponse> => {
    const response = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        credentials: "include",
        signal
    });

    const data: MeResponse = await response.json();

    if (!response.ok) {
        throw new Error("No hay una sesión activa");
    }

    return data;
};

export const logout = async (): Promise<void> => {
    const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("No se pudo cerrar la sesión");
    }
};

// REGISTRAR PERSONA
export const register = async (datos: {
    nombre: string;
    email: string;
    password: string;
}): Promise<void> => {

    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(datos)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Error al registrar la persona");
    }
};