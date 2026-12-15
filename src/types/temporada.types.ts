export interface Temporada {
    id: number;
    nombre: string;
    fechaInicio: string | null;
    fechaFin: string | null;
    activa: boolean | null;
}