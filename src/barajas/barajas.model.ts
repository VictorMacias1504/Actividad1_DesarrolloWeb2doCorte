export enum Tipo {
    aire = "aire",
    agua = "agua",
    fuego = "fuego",
    tierra = "tierra"

}

export interface barajasmagia {
    nombre: string;
    tipo: Tipo;
    id: number;
    nive_poder: number;
    ciudadOrige: string;
    img: string
}