export interface ResumenDashboard {
    deudaPendiente: number;
    totalRecaudado: number;
    importeTotal: number;
    jugadoresSancionados: number;
    estadisticasMultas: EstadisticasMultas;
}

export interface EstadisticasMultas {
    totalMultas: number;
    multasPagadas: number;
    multasPendientes: number;
    porcentajePagadas: number;
    porcentajePendientes: number;
}

export interface JugadorRankingDeuda {
    idJugador: number;
    nombre: string;
    apodo: string | null;
    deudaPendiente: number;
    totalMultas: number;
}

export interface JugadorRankingMultas {
    idJugador: number;
    nombre: string;
    apodo: string | null;
    totalMultas: number;
}

export interface DashboardResponse {
    dashboard: ResumenDashboard;
    rankingDeuda: JugadorRankingDeuda[];
    rankingMultas: JugadorRankingMultas[];
}