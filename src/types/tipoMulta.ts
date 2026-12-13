export interface TipoMulta {
    id: number;
    nombre: string;
    descripcion: string | null;
    importeBase: number;
    activa: boolean | null;
}

export interface CrearTipoMulta {
    nombre: string;
    descripcion: string;
    importeBase: number;
}