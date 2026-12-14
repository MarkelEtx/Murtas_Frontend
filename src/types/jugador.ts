export interface Jugador {
    id: number;
    idPersona: number | null;
    nombre: string;
    capitan: boolean;
    posicion: number;
    dorsal: number;
    fechaAlta: string | null;
    activo: boolean | null;
    apodo: string | null;
}