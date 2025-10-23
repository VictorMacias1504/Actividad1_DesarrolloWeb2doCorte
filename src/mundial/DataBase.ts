import { equipos, Jugadores } from "./mundial.model";

export const Equipo: equipos[] = [{
    id: 1,
    pais: 'Mexico',
    confederacion: 'concacaf',
    vecesCampeon: 3,
    Escudo: 'https://www.futboltotal.com.mx/futbol-mexicano/seleccion-mexicana/seleccion-mexicana-por-que-cambiaron-de-escudo-significado-del-nuevo-logo-y-cambios-a-lo-largo-de-su-historia/2022/11/',
    jugadores: []
},
{
    id: 2,
    pais: 'Estados Unidos',
    confederacion: 'concacaf',
    vecesCampeon: 1,
    Escudo: 'https://es.dreamstime.com/emblema-del-logo-de-la-selecci%C3%B3n-nacional-f%C3%BAtbol-estados-unidos-representa-en-competiciones-internacionales-masculino-el-image262049750',
    jugadores: []
},
{
    id: 3,
    pais: 'canada',
    confederacion: 'concacaf',
    vecesCampeon: 2,
    Escudo: 'https://mx.pinterest.com/pin/323414817004303782/',
    jugadores: []
},
{
    id: 4,
    pais: 'Costa Rica',
    confederacion: 'concacaf',
    vecesCampeon: 3,
    Escudo: 'https://co.pinterest.com/pin/seleccin-de-costa-rica--177399672815740580/',
    jugadores: []
}]

export const jugadores: Jugadores[] = [{
    id: 1,
    nombre: 'Memo Ochoa',
    edad: 40,
    equipo: 1,
    urlImagen: 'https://www.marca.com/mx/futbol/liga-mx/2023/02/14/63ebec15ca4741854c8b45f6.html',
    dribling: 2,
    velocidad: 85,
    regate: 10
},
{
    id: 2,
    nombre: 'Christian Mate Pulisic',
    edad: 27,
    equipo: 2,
    urlImagen: 'https://commons.wikimedia.org/wiki/File:USMNT_vs._Trinidad_and_Tobago_(48125059622)_(cropped).jpg',
    dribling: 5,
    velocidad: 80,
    regate: 8
},
{
    id: 3,
    nombre: 'Alphonso Boyle Davies',
    edad: 24,
    equipo: 3,
    urlImagen: 'https://commons.wikimedia.org/wiki/File:2022-07-30_Fu%C3%9Fball,_M%C3%A4nner,_DFL-Supercup,_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3286_by_Stepro.jpg',
    dribling: 7,
    velocidad: 90,
    regate: 10
},
{
    id: 4,
    nombre: 'Keilor Antonio Navas Gamboa',
    edad: 38,
    equipo: 4,
    urlImagen: 'https://commons.wikimedia.org/wiki/File:Keylor_Navas_2018_(cropped).jpg',
    dribling: 8,
    velocidad: 85,
    regate: 7
}
]
