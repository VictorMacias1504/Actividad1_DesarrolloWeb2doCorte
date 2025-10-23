import { Injectable } from '@nestjs/common';
import { Equipo, jugadores} from './DataBase';
import { equipos, Jugadores } from './mundial.model';

@Injectable()
export class MundialService {
    getEquipos() {
    return Equipo.map((equipo) => {
      const jugadoresEquipo = jugadores.filter((j) =>
        equipo.jugadores.includes(j.id),
      );

      return { ...equipo, jugadores: jugadoresEquipo };
    });
  }

  getEquipoId(id: number) {
    const equipo = Equipo.find((e) => e.id === id);

    if (!equipo) {
      return `No existe un equipo con id ${id}`;
    }

    const jugadoresEquipo = jugadores.filter((j) =>
      equipo.jugadores.includes(j.id),
    );

    return { ...equipo, jugadores: jugadoresEquipo };
  }

  getJugadores() {
    return jugadores.map((jugador) => {
      const equipo = Equipo.find((e) => e.id === jugador.equipo);

      return { ...jugador, equipo };
    });
  }

  getJugadoresId(id: number) {
    const jugador = jugadores.find((j) => j.id === id);

    if (!jugador) {
      return `No existe un jugador con id ${id}`;
    }

    const equipo = Equipo.find((e) => e.id === jugador.equipo);

    return { ...jugador, equipo };
  }
}

