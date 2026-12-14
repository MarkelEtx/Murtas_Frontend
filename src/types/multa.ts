import type { TipoMulta } from "./tipoMulta";

// MULTA
export interface Multa {
    id: number;
    idJugador: number;
    idTipoMulta: number;
    idTemporada: number;
    importe: number | string;
    fechaMulta: string | null;
    pagada: boolean;
    activa: boolean | null;
    observaciones: string | null;

    tipoMulta: TipoMulta;
    temporada: {
        id: number;
        nombre: string;
        fechaInicio: string | null;
        fechaFin: string | null;
        activa: boolean | null;
    };
}

// RESUMEN DE MIS MULTAS
export interface ResumenMisMultas {
    totalMultas: number;
    multasPendientes: number;
    multasPagadas: number;
    deudaPendiente: number;
    totalPagado: number;
    importeTotal: number;
}

// RESPUESTA DE MIS MULTAS
export interface MisMultasResponse {
    resumen: ResumenMisMultas;
    multas: Multa[];
}