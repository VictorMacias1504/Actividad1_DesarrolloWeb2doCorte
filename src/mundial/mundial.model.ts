export interface equipos {
    id: number;
    pais: string;
    confederacion: string;
    vecesCampeon: number;
    Escudo: string;
    jugadores: number[];
}

export interface Jugadores {
    id: number;
    nombre: string;
    edad: number;
    equipo: number;
    urlImagen: string;
    dribling: number;
    velocidad: number;
    regate: number;
}