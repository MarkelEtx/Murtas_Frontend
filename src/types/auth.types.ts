export interface Jugador {
    id: number;
    nombre: string;
    dorsal: number;
    posicion: number;
    capitan: boolean;
}

export interface User {
    id: number;
    nombre: string;
    email: string;
    jugador: Jugador | null;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface LoginResponse {
    ok: boolean;
    message: string;
    data: {
        token: string;
        user: User;
    };
}

export interface MeResponse {
    ok: boolean;
    data: User;
}